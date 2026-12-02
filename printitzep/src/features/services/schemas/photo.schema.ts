
import { z } from "zod";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export const photoSchema = z
  .file()
  .mime(ALLOWED_IMAGE_TYPES)
  .max(MAX_FILE_SIZE, "Maximum image size is 10 MB");
