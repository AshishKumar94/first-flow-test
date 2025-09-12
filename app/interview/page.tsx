"use client";

import { useCallback, useState, useRef, type ReactElement } from "react";
import { useFetchImages } from "./useFetchImages";
import Modal from "@mui/material/Modal";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";

type ImageData = {
  author: string;
  height: number;
  id: string;
  url: string;
  download_url: string;
  width: number;
};

const ImageComponent = ({
  image,
  onClick,
}: {
  image: ImageData;
  onClick: (imageUrl: string) => void;
}): ReactElement => {
  const imageUrl = `${image.download_url}.jpg`;
  return (
    <img
      className="cursor-pointer"
      onClick={() => onClick(imageUrl)}
      src={imageUrl}
      style={{ height: "300px", width: "400px" }}
    />
  );
};

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgColor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
};

const ImageView = () => {
  const containerRef = useRef(null);

  const [imageUrl, setImageUrl] = useState<undefined | string>();

  const handleClose = () => {
    setImageUrl(undefined);
  };

  const handleClickImage = useCallback((imageUrl: string) => {
    setImageUrl(imageUrl);
  }, []);

  const { images } = useFetchImages({ containerRef });

  return (
    <div className="w-full h-screen p-3">
      <div id="image-container" className="images-container overflow-scroll">
        <div className="flex flex-wrap gap-5">
          {images.length > 0
            ? images.map((image) => (
                <ImageComponent
                  key={image.id}
                  image={image}
                  onClick={handleClickImage}
                />
              ))
            : null}
        </div>
        <div ref={containerRef} className="h-12 w-full"></div>
      </div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={!!imageUrl}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Box sx={style}>
          <img
            className="cursor-pointer"
            src={imageUrl}
            style={{ height: "600px", width: "1000px" }}
          />
        </Box>
      </Modal>
    </div>
  );
};

export default ImageView;
