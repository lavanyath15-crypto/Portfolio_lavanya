import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt: string;
  link?: string;
}

const WorkImage = ({ image, alt, link }: Props) => {
  const img = <img src={image} alt={alt} />;
  if (!link) return <div className="work-image">{img}</div>;
  return (
    <a
      className="work-image"
      href={link}
      target="_blank"
      rel="noreferrer"
      data-cursor="disable"
    >
      {img}
      <div className="work-link">
        <MdArrowOutward />
      </div>
    </a>
  );
};

export default WorkImage;
