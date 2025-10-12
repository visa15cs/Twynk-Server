import { Injectable, Inject, forwardRef } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Notification, NotificationDocument } from './notification.schema';
import { Model } from 'mongoose';
import { NotificationGateway } from './notification.gateway';
import { Post, PostDocument } from 'src/posts/post.schema';

@Injectable()
export class NotificationService {
  constructor(
    @InjectModel(Notification.name)
    private notificationModel: Model<NotificationDocument>,

    @Inject(forwardRef(() => NotificationGateway))
    private gateway: NotificationGateway,

    @InjectModel(Post.name)
    private postModel: Model<PostDocument>,
  ) { }

  async createLikeNotification(
    senderId: string,
    _recipientId: string, // 🔸 keep param to preserve callers if any; not used
    postId: string
  ): Promise<void> {
    const post = await this.postModel.findById(postId).populate('author');
    if (!post || !post.author) return;

    // author can be an ObjectId or a populated document.
    const author: any = post.author as any;
    const recipientId =
      author && (author._id ? author._id.toString() : (typeof author.toString === 'function' ? author.toString() : String(author)));

    if (recipientId === senderId) return;

    const notification = await this.notificationModel.create({
      recipient: recipientId, // ✅ ObjectId string
      sender: senderId,
      type: 'like',
      post: postId,
    }) as NotificationDocument;

    this.gateway.sendNotification(recipientId, {
      type: 'like',
      sender: senderId,
      postId,
      message: 'Someone liked your post',
      createdAt: notification.get('createdAt'),
    });
  }

  async getNotifications(userId: string) {
    return this.notificationModel
      .find({ recipient: userId })
      .sort({ createdAt: -1 })
      .populate('sender post');
  }

  async markAsRead(id: string) {
    return this.notificationModel?.findByIdAndUpdate ? this.notificationModel.findByIdAndUpdate(id, { isRead: true }) : null;
  }

  async createReplyNotification(senderId: string, parentPostId: string): Promise<void> {
    const parentPost = await this.postModel.findById(parentPostId).populate('author');
    if (!parentPost || !parentPost.author) return;

    const author: any = parentPost.author as any;
    const recipientId =
      author && (author._id ? author._id.toString() : (typeof author.toString === 'function' ? author.toString() : String(author)));

    if (recipientId === senderId) return;

    const notification = await this.notificationModel.create({
      recipient: recipientId,
      sender: senderId,
      type: 'reply',
      post: parentPostId,
    });

    this.gateway.sendNotification(recipientId, {
      type: 'reply',
      sender: senderId,
      postId: parentPostId,
      message: 'Someone replied to your post',
      createdAt: notification.get('createdAt'),
    });
  }
}