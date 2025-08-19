import multer from "multer";

export const uplod = multer({storage: multer.diskStorage({})})