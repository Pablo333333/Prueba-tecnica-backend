import { ApiProperty } from "@nestjs/swagger";
import { IsObject } from "class-validator";

export class UpdateAclDto {
  @ApiProperty({ type: Object })
  @IsObject()
  acl: {
    owners: string[];
    readers: string[];
    updaters: string[];
    roles: string[];
  };
}
