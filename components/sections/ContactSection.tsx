export default function ContactSection() {
  return (
    <section id="kontak" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8 text-center">Hubungi Kami</h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Info Kontak */}
          <div>
            <p className="mb-2">
              <span className="font-semibold">Alamat:</span> Cicadas, Kec. Gn.
              Putri, Kabupaten Bogor, Jawa Barat 16964
            </p>
            <p className="mb-2">
              <span className="font-semibold">Telepon:</span> +6289682249406
            </p>
            <p className="mb-2">
              <span className="font-semibold">Email:</span>{" "}
              <a
                href="mailto:Tifahhh21@gmail.com"
                className="text-blue-600 hover:underline"
              >
                Tifahhh21@gmail.com
              </a>
            </p>
          </div>

          {/* Google Maps */}
          <div className="w-full h-[300px] rounded-lg overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.6738085340876!2d106.91997187574398!3d-6.435925693555227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69953779b868f5%3A0x69ac067c0f3243d8!2sGg.%20Sawo%2C%20Cicadas%2C%20Kec.%20Gn.%20Putri%2C%20Kabupaten%20Bogor%2C%20Jawa%20Barat%2016964!5e0!3m2!1sid!2sid!4v1761642721882!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
