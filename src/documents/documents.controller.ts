import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  UploadedFile,
  ParseIntPipe,
  UseGuards,
  ForbiddenException,
  CanActivate,
  ExecutionContext,
  Injectable,
} from "@nestjs/common";
import { Req } from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiConsumes,
  ApiBody,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";

import { CreateDocumentDto } from "../dto/create-document.dto";
import { UpdateAclDto } from "../dto/update-acl.dto";
import { UpdateRetentionDto } from "../dto/update-retention.dto";
import { CreateDocumentVersionDto } from "../dto/create-document-version.dto";
import { logger } from "../logger";

@Injectable()
export class MockAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    return true;
  }
}

@ApiTags("documents")
@Controller("documents")
export class DocumentsController {
  @Post()
  @ApiOperation({ summary: "Registrar documento y almacenar binario" })
  @ApiConsumes("multipart/form-data")
  @ApiBody({ type: CreateDocumentDto })
  createDocument(@Body() body: CreateDocumentDto, @UploadedFile() file: any) {
    return { message: "Not implemented" };
  }

  @Get(":id")
  @ApiOperation({
    summary: "Obtener metadatos de documento (requiere auth y ACL)",
  })
  @ApiParam({ name: "id" })
  @ApiQuery({
    name: "user",
    required: false,
    description: "Usuario simulando autenticación/ACL",
  })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: "Documento encontrado",
    schema: {
      example: {
        _id: "abc123",
        customerId: "customer123",
        processId: "process456",
        taxonomy: { domain: "finance", category: "invoice", docType: "pdf" },
        currentVersion: 2,
        acl: {
          owners: ["user1"],
          readers: ["user2"],
          updaters: ["user3"],
          roles: ["admin"],
        },
        retention: { policyId: "ret123", deleteAt: null, mode: "soft" },
        createdAt: "2025-09-20T12:00:00.000Z",
        updatedAt: "2025-09-20T12:00:00.000Z",
        deletedAt: null,
      },
    },
  })
  @UseGuards(MockAuthGuard)
  getDocument(
    @Param("id") id: string,
    @Query("user") user?: string,
    @Req() req?: any
  ) {
    const requestId =
      req?.headers?.["x-request-id"] ||
      Math.random().toString(36).substring(2, 10);

    logger.info(
      { requestId, user: user || "anon", endpoint: `/documents/${id}` },
      "GET /documents/:id"
    );

    // Simulación de ACL: solo "user1" puede ver el documento
    if (user && user !== "user1") {
      logger.warn({ requestId, user }, "Forbidden for user");
      throw new ForbiddenException(
        "No tienes permisos para ver este documento"
      );
    }

    // Mock de documento para prueba
    return {
      _id: id,
      customerId: "customer123",
      processId: "process456",
      taxonomy: { domain: "finance", category: "invoice", docType: "pdf" },
      currentVersion: 2,
      acl: {
        owners: ["user1"],
        readers: ["user2"],
        updaters: ["user3"],
        roles: ["admin"],
      },
      retention: {
        policyId: "ret123",
        deleteAt: null,
        mode: "soft",
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
    };
  }

  @Get()
  @ApiOperation({ summary: "Listar documentos con filtros y paginación" })
  @ApiQuery({ name: "customerId", required: false })
  @ApiQuery({ name: "taxonomy", required: false, type: String })
  @ApiQuery({ name: "page", required: false, type: Number })
  @ApiQuery({ name: "limit", required: false, type: Number })
  getDocuments(@Query() query: any) {
    return { message: "Not implemented" };
  }

  @Post(":id/versions")
  @ApiOperation({ summary: "Agregar nueva versión de documento" })
  @ApiParam({ name: "id" })
  @ApiConsumes("multipart/form-data")
  @ApiBody({ type: CreateDocumentVersionDto })
  addVersion(
    @Param("id") id: string,
    @Body() body: CreateDocumentVersionDto,
    @UploadedFile() file: any
  ) {
    return { message: "Not implemented" };
  }

  @Get(":id/versions")
  @ApiOperation({ summary: "Listar versiones de un documento" })
  @ApiParam({ name: "id" })
  getVersions(@Param("id") id: string) {
    return { message: "Not implemented" };
  }

  @Get(":id/content")
  @ApiOperation({ summary: "Descargar binario protegido" })
  @ApiParam({ name: "id" })
  @ApiQuery({ name: "version", required: false, type: Number })
  getContent(
    @Param("id") id: string,
    @Query("version", ParseIntPipe) version?: number
  ) {
    return { message: "Not implemented" };
  }

  @Patch(":id/acl")
  @ApiOperation({ summary: "Actualizar ACL" })
  @ApiParam({ name: "id" })
  updateAcl(@Param("id") id: string, @Body() body: UpdateAclDto) {
    return { message: "Not implemented" };
  }

  @Patch(":id/retention")
  @ApiOperation({ summary: "Actualizar retención" })
  @ApiParam({ name: "id" })
  updateRetention(@Param("id") id: string, @Body() body: UpdateRetentionDto) {
    return { message: "Not implemented" };
  }

  @Delete(":id")
  @ApiOperation({
    summary: "Eliminar documento (aplica política de retención)",
  })
  @ApiParam({ name: "id" })
  deleteDocument(@Param("id") id: string) {
    return { message: "Not implemented" };
  }
}
