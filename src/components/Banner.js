import "./Banner.css";
import bannerImg from "../assets/images/banner.jpg"; // apna banner image

export default function Banner() {
  return (
    <section className="banner">
      <img src={bannerImg} alt="Banner" className="banner-img" />
    </section>
  );
}
