import express from "express";
import { createMusic, createAlbum, fetchMusics, fetchAlbums, getAlbumsById } from "../controllers/music.controller.js";
import {authArtist, authUser} from "../middelwares/auth.middleware.js";

const router = express.Router();

router.post("/create-music", authArtist, createMusic)
router.post("/create-album", authArtist, createAlbum)

router.get("/", authUser, fetchMusics)
router.get("/albums", authUser, fetchAlbums)
router.get("/albums/:albumId", authUser, getAlbumsById)

export default router