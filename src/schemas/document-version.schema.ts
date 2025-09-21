import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema } from "mongoose";

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class DocumentVersion extends Document {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: "DocumentEntity",
    required: true,
    index: true,
  })
  documentId: string;

  @Prop({ required: true })
  version: number;

  @Prop({ required: true })
  filename: string;

  @Prop({ required: true })
  mimeType: string;

  @Prop({ required: true })
  size: number;

  @Prop()
  hash?: string;

  @Prop({ required: true })
  storageKey: string;

  @Prop({ required: true })
  status: string;

  @Prop({ required: true })
  createdBy: string;
}

export const DocumentVersionSchema =
  SchemaFactory.createForClass(DocumentVersion);
DocumentVersionSchema.index({ documentId: 1, version: 1 }, { unique: true });
DocumentVersionSchema.index({ createdAt: 1 });
