import { ApiProperty } from "@nestjs/swagger";
import { IsObject } from "class-validator";

export class UpdateRetentionDto {
  @ApiProperty({ type: Object })
  @IsObject()
  retention: {
    policyId?: string;
    deleteAt?: Date;
    mode?: string;
  };
}
