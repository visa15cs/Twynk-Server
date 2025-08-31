import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreateUserPostDto } from './dto/create-user-post.dto';
import { UpdateUserPostDto } from './dto/update-user-post.dto';
import { UserPostsService } from './user-posts.service';

@Controller('u')
export class UserPostsController {
  constructor(private readonly userPostsService: UserPostsService) { }


  @UseGuards(AuthGuard('jwt'))
  @Get(':handle/posts')
  async getPostsByHandle(@Param('handle') id: string): Promise<any> {
    return this.userPostsService.getPostsByUser(id);
  }

  @Post()
  create(@Body() createUserPostDto: CreateUserPostDto) {
    return this.userPostsService.create(createUserPostDto);
  }

  @Get()
  findAll() {
    return this.userPostsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userPostsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserPostDto: UpdateUserPostDto) {
    return this.userPostsService.update(+id, updateUserPostDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userPostsService.remove(+id);
  }
}
