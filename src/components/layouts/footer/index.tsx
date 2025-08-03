import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Container } from "../container"
import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faInstagram, faTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <section className="bg-primary md:mt-20 mt-10">
      <Container>
        <div className="py-10 text-muted min-w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 md:place-items-center gap-6">
            <div>
              <div className="flex items-center gap-1 pb-2.5">
                <h4 className="text-lg font-semibold">
                  SMK Negeri 8 <span className="text-secondary underline">Jakarta</span>
                </h4>
              </div>
              <p className="text-sm tracking-wider font-light text-muted">
                SMK Negeri 8 Jakarta adalah Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias beatae ab maiores ipsum, nam nulla! Perferendis iste dolore facere! Est!
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold pb-2.5">Hubungi Kami</h4>
              <div className="flex items-center mb-2">
                <FontAwesomeIcon icon={faLocationDot} className="mr-2" />
                <p className="text-sm tracking-wider font-light text-muted">Jl. Imam Bonjil No. 1, Semarang</p>
              </div>
              <div className="flex items-center mb-2">
                <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
                <p className="text-sm tracking-wider font-light text-muted">s9Nv2@example.com</p>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon={faPhone} className="mr-2" />
                <p className="text-sm tracking-wider font-light text-muted">+6281-2345-6789</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold pb-2.5">Waktu Kantor</h4>
              <p className="text-sm tracking-wider font-light text-muted pb-2">Senin - Jumat: 08:00 - 16:00</p>
              <p className="text-sm tracking-wider font-light text-muted">Sabtu: Tutup</p>
              <h4 className="text-lg font-semibold pb-2.5 pt-2">Ikuti Kami</h4>
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faFacebook} className="text-md" />
                <FontAwesomeIcon icon={faInstagram} className="text-md" />
                <FontAwesomeIcon icon={faTwitter} className="text-md" />
                <FontAwesomeIcon icon={faYoutube} className="text-md" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Footer