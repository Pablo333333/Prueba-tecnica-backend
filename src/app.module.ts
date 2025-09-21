import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { DocumentsModule } from "./documents/documents.module";
import { VersionsModule } from "./versions/versions.module";

@Module({
  imports: [
    MongooseModule.forRoot("mongodb://localhost:27017/documentdb"),
    DocumentsModule,
    VersionsModule,
  ],
})
export class AppModule {}
