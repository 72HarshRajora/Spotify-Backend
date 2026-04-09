import jwt from "jsonwebtoken";
import cloudinary from "../../../File upload/src/config/cloudinary.js";
import musicModel from "../db/models/music.model.js";
import { v4 as uuid } from "uuid";
import albumModel from "../db/models/album.model.js";

const createMusic = async (req, res) => {

    try {
        const isMusicExist = await musicModel.findOne({
            title: req.body.title
        })

        if (isMusicExist) {
            return res.status(409).json({
                message: "This music already exist."
            })
        }

        let cleanName = req.file.originalname.replace(/\s+/g, "-");
        let dotIndex = cleanName.lastIndexOf(".");
        if (dotIndex !== -1) {
            cleanName = cleanName.slice(0, dotIndex);
        }

        const publicName = `${uuid()}-${cleanName}`
        const uploadFile = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`

        const result = await cloudinary.uploader.upload(uploadFile, {
            public_id: publicName,
            folder: "music",
            resource_type: "auto"
        })

        const music = await musicModel.create({
            uri: result.secure_url,
            title: req.body.title,
            artist: req.user.id
        })

        res.status(201).json({
            message: "Music created successfully.",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        })
    }
    catch (err) {
        console.log(err);

        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

const createAlbum = async (req, res) => {
    const {title, musics} = req.body;

    const album = await albumModel.create({
        title,
        musics,
        artist: req.user.id
    })

    res.status(201).json({
        message: "Album created successfully.",
        album: {
            title: album.title,
            musics: album.musics,
            artist: album.artist
        }
    })
}

const fetchMusics = async (req, res) => {
    const musics = await musicModel.find().skip(1).limit(2).populate("artist", "username email")

    res.status(200).json({
        message: "Musics fetched successfully.",
        musics
    })
}

const fetchAlbums = async (req, res) => {
    const albums = await albumModel.find().select("title artist").populate("artist", "username email")

    res.status(200).json({
        message: "Album fetch successfully.",
        albums
    })
}

const getAlbumsById = async (req, res) => {
    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("artist", "username email").populate("musics", "title uri")

    res.status(200).json({
        message: "Album fetch successfully.",
        album
    })
}

export { createMusic, createAlbum, fetchMusics, fetchAlbums, getAlbumsById }