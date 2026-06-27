import express from "express";

import {

getDestinations,
addDestination,
deleteDestination,
toggleVisited,
updateDestination

} from "../controllers/destinationController.js";

const router = express.Router();

router.get("/",getDestinations);

router.post("/",addDestination);

router.put("/:id",updateDestination);

router.patch("/:id/visited",toggleVisited);

router.delete("/:id",deleteDestination);

export default router;