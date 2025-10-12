import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './post.dto';
import { PostDocument } from './post.schema';
import { AuthGuard } from '@nestjs/passport';

@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) { }
    @UseGuards(AuthGuard('jwt'))
    @Post()
    async create(@Body() dto: CreatePostDto, @Req() req): Promise<PostDocument> {
        const authorId = req.user.id;
        return this.postsService.create(dto, authorId);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get()
    async getAll(@Req() req): Promise<PostDocument[]> {
        return this.postsService.findAll();
    }

    @UseGuards(AuthGuard('jwt'))
    @Get(':id')
    async getByID(@Param('id') id: string): Promise<{ parent: PostDocument; children: PostDocument[] }> {
        return this.postsService.getById(id);
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('like/:id')
    async likePost(@Req() req, @Param('id') id: string): Promise<PostDocument> {
        const likerId = req.user.id.toString();
        return this.postsService.likePost(id, likerId);
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('repost/:id')
    async rePost(@Req() req, @Param('id') id: string): Promise<PostDocument> {
        return this.postsService.rePost(id);
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('reply/:id')
    async reply(@Req() req, @Param('id') id: string, @Body('text') text: string): Promise<PostDocument> {
        return this.postsService.reply(id, req.user.id, text);
    }
}
