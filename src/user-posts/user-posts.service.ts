import { Injectable } from '@nestjs/common';
import { CreateUserPostDto } from './dto/create-user-post.dto';
import { UpdateUserPostDto } from './dto/update-user-post.dto';
import { Post, PostDocument } from 'src/posts/post.schema';
import { InjectModel } from '@nestjs/mongoose';
import { AuthUser, AuthUserDocument } from 'src/auth/auth-user.schema';
import { Model } from 'mongoose';
import { plainToInstance } from 'class-transformer';


@Injectable()
export class UserPostsService {

  constructor(@InjectModel(AuthUser.name) private readonly authModel: Model<AuthUserDocument>, @InjectModel(Post.name) private readonly postModel: Model<PostDocument>) { }

  create(createUserPostDto: CreateUserPostDto) {
    return 'This action adds a new userPost';
  }

  findAll() {
    return `This action returns all userPosts`;
  }

  findOne(id: number) {
    return `This action returns a #${id} userPost`;
  }

  update(id: number, updateUserPostDto: UpdateUserPostDto) {
    return `This action updates a #${id} userPost`;
  }

  remove(id: number) {
    return `This action removes a #${id} userPost`;
  }

  async getPostsByUser(userId: string): Promise<any> {
    const user = await this.authModel.findOne({ username: userId }).exec();
    if (!user) {
      throw new Error('User not found');
    }
    const posts = await this.postModel.find({ author: user._id, parentId: '0' }).populate('author').exec();
    return {
      ...user.toObject(),
      posts,
    };
  }
}
