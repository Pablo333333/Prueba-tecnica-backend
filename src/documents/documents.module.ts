import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { DocumentsController } from "./documents.controller";
import { DocumentEntity, DocumentSchema } from "../schemas/document.schema";
import {
  DocumentVersion,
  DocumentVersionSchema,
} from "../schemas/document-version.schema";
import { AuditLog, AuditLogSchema } from "../schemas/audit-log.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DocumentEntity.name, schema: DocumentSchema },
      { name: DocumentVersion.name, schema: DocumentVersionSchema },
      { name: AuditLog.name, schema: AuditLogSchema },
    ]),
  ],
  controllers: [DocumentsController],
  providers: [],
})
export class DocumentsModule {}
