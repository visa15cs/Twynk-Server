import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './post.schema';
import { CreatePostDto } from './post.dto';
import { AuthUser, AuthUserDocument } from 'src/auth/auth-user.schema';
import { NotificationService } from 'src/notification/notification.service';

@Injectable()
export class PostsService {
    constructor(
        @InjectModel(Post.name) private postModel: Model<PostDocument>,
        @InjectModel(AuthUser.name) private authModel: Model<AuthUserDocument>,
        private readonly notificationService: NotificationService,) { }

    async create(createPostDto: CreatePostDto, authorId: string): Promise<PostDocument> {
        const createdPost = await new this.postModel({
            ...createPostDto,
            author: authorId,
        }).save();
        return this.postModel.findById(createdPost._id).populate('author').exec();
    }

    async findAll(): Promise<PostDocument[]> {
        return this.postModel.find({ parentId: '0' }).populate('author').exec();
    }

    async likePost(id: string, likerId: string): Promise<PostDocument> {
        const updatedPost = await this.postModel.findByIdAndUpdate(
            id,
            {
                $inc: { likeCount: 1 },
                $set: { liked: true },
            },
            { new: true }
        ).populate('author').exec();
        if (updatedPost) {
            await this.notificationService.createLikeNotification(likerId,
                updatedPost.author.toString(),
                updatedPost._id.toString()
            );
        }
        return updatedPost;
    }


    async rePost(id: string): Promise<PostDocument> {
        return this.postModel.findByIdAndUpdate(id,
            {
                $inc: {
                    repostCount: 1
                },
                $set: { reposted: true }
            },
            { new: true }
        ).exec();
    }

    async reply(parentId: string, authorId: string, text: string): Promise<PostDocument> {
        const post = await this.postModel.create({
            text,
            parentId,
            author: authorId,
        });
        await this.postModel.findByIdAndUpdate(parentId, {
            $inc: { replyCount: 1 },
        });
        await this.notificationService.createReplyNotification(authorId, parentId);
        return post.populate('author');
    }

    async getById(id: string): Promise<{ parent: PostDocument; children: PostDocument[] }> {
        const [parent, children] = await Promise.all([
            this.postModel.findById(id).populate('author').lean().exec(),
            this.postModel.find({ parentId: id }).populate('author').exec()
        ]);
        return { parent, children };
    }
}
