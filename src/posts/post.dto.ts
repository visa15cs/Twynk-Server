import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty()
  text: string;
}
export class UpdatePostDto {
  text: string;
  likeCount: string;
  responseCount: string;
}