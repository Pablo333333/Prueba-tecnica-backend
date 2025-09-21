import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema } from "mongoose";

@Schema()
export class AuditLog extends Document {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: "DocumentEntity",
    required: true,
    index: true,
  })
  documentId: string;

  @Prop()
  version?: number;

  @Prop({ required: true })
  action: string;

  @Prop({ required: true })
  actorId: string;

  @Prop([String])
  roles?: string[];

  @Prop()
  ip?: string;

  @Prop()
  userAgent?: string;

  @Prop({ required: true, index: true })
  timestamp: Date;

  @Prop({ required: true })
  result: string;

  @Prop()
  reason?: string;
}

export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);
AuditLogSchema.index({ documentId: 1 });
AuditLogSchema.index({ version: 1 });
AuditLogSchema.index({ timestamp: 1 });
