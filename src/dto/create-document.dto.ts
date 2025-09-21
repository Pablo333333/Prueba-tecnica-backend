import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsOptional, IsObject, IsNumber } from "class-validator";

export class CreateDocumentDto {
  @ApiProperty()
  @IsString()
  customerId: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  processId?: string;

  @ApiProperty({ type: Object })
  @IsObject()
  taxonomy: {
    domain: string;
    category: string;
    docType: string;
  };

  @ApiProperty()
  @IsNumber()
  currentVersion: number;

  @ApiProperty({ type: Object })
  @IsObject()
  acl: {
    owners: string[];
    readers: string[];
    updaters: string[];
    roles: string[];
  };

  @ApiProperty({ type: Object })
  @IsObject()
  retention: {
    policyId?: string;
    deleteAt?: Date;
    mode?: string;
  };
}
