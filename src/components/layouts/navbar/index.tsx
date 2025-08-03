import { Link } from "react-router-dom";
import { Container } from "../container";
import logo from "@/assets/react.svg";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav className="bg-background sticky top-0 z-50" initial={{ y: -150 }} animate={{ y: 0 }} transition={{ duration: 0.5, type: "spring", stiffness: 120 }}>
      <Container>
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="logo" className="w-7" />
            <Link to="/" className="font-semibold lg:text-lg text-base">
              SMK Negeri 8 <span className="text-primary">Jakarta</span>
            </Link>
          </div>

          {/* Hamburger Button */}
          <button className="lg:hidden p-2 rounded-md focus:outline-none cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Beranda */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link to={"/"}>Beranda</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Profile */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Profil</NavigationMenuTrigger>
                  <NavigationMenuContent className="min-w-60 p-4">
                    {/* Profil Sekolah */}
                    <span className="font-semibold pb-1 text-muted-foreground">Sekolah</span>
                    <hr />
                    {[
                      ["Visi Misi", "/profil/sekolah/visi-misi"],
                      ["Sejarah", "/profil/sekolah/sejarah"],
                      ["Struktur Organisasi", "/profil/sekolah/struktur"],
                      ["Kepala Sekolah", "/profil/sekolah/kepala"],
                      ["Sarana dan Prasarana", "/profil/sekolah/sarana"],
                    ].map(([label, path]) => (
                      <NavigationMenuLink>
                        <Link to={path}>{label}</Link>
                      </NavigationMenuLink>
                    ))}

                    {/* Profil Jurusan */}
                    <span className="font-semibold pb-1 text-muted-foreground">Jurusan</span>
                    <hr />
                    {[
                      ["Akuntansi", "/profil/jurusan/akuntansi"],
                      ["Broadcasting", "/profil/jurusan/broadcasting"],
                      ["Rekayasa Perangkat Lunak", "/profil/jurusan/rekayasa-perangkat-lunak"],
                    ].map(([label, path]) => (
                      <NavigationMenuLink>
                        <Link to={path}>{label}</Link>
                      </NavigationMenuLink>
                    ))}
                    <hr />

                    <NavigationMenuLink asChild>
                      <Link to={"/profil/prestasi"}>Prestasi</Link>
                    </NavigationMenuLink>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Berita */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Berita</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    {[
                      ["Berita Sekolah", "/berita-sekolah"],
                      ["Pengumuman", "/pengumuman"],
                    ].map(([label, path]) => (
                      <NavigationMenuLink className="min-w-48">
                        <Link to={path}>{label}</Link>
                      </NavigationMenuLink>
                    ))}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* GTK */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>GTK</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    {[
                      ["Guru", "/guru"],
                      ["Tenaga Kependidikan", "/tenaga-kependidikan"],
                    ].map(([label, path]) => (
                      <NavigationMenuLink className="min-w-48">
                        <Link to={path}>{label}</Link>
                      </NavigationMenuLink>
                    ))}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Siswa */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Siswa</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    {[
                      ["Data Siswa", "/data-siswa"],
                      ["Organisasi dan Ekskul", "/organisasi-ekskul"],
                    ].map(([label, path]) => (
                      <NavigationMenuLink className="min-w-48">
                        <Link to={path}>{label}</Link>
                      </NavigationMenuLink>
                    ))}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Alumni, Galeri, Dudika */}
            {[
              ["Alumni", "/alumni"],
              ["Galeri", "/galeri"],
              ["Dudika", "/dudika"],
            ].map(([label, path]) => (
              <NavigationMenu key={label}>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link to={path}>{label}</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            ))}
          </div>

          {/* Button Kontak */}
          <Link to="/kontak" className="hidden lg:block">
            <Button className="text-sm cursor-pointer">Kontak</Button>
          </Link>
        </div>

        {/* Menu Mobile */}
        {menuOpen && (
          <div className="lg:hidden flex flex-col gap-2 pb-4">
            <Link to="/" className="px-4 py-2 hover:bg-muted rounded-md">
              Beranda
            </Link>
            {/* Accordion Group */}
            <Accordion type="multiple" className="w-full">
              {/* Profil */}
              <AccordionItem value="profil" className="px-4 py-2 hover:bg-muted rounded-md">
                <AccordionTrigger>Profil</AccordionTrigger>
                <AccordionContent className="pl-2">
                  <p className="font-semibold text-sm pb-1.5 text-gray-600">Sekolah</p>
                  <hr className="py-0.5" />
                  <div className="flex flex-col gap-1.5 pl-2">
                    <Link to="/profil/sekolah/visi-misi">Visi Misi</Link>
                    <Link to="/profil/sekolah/sejarah">Sejarah</Link>
                    <Link to="/profil/sekolah/struktur-organisasi">Struktur Organisasi</Link>
                    <Link to="/profil/sekolah/kepala-sekolah">Kepala Sekolah</Link>
                    <Link to="/profil/sekolah/sarana-prasarana">Sarana & Prasarana</Link>
                  </div>
                  <p className="font-semibold text-sm mt-2 pb-1.5 text-gray-600">Jurusan</p>
                  <hr className="py-0.5" />
                  <div className="flex flex-col gap-1.5 pl-2">
                    <Link to="/profil/jurusan/tbsm">TBSM</Link>
                    <Link to="/profil/jurusan/aph">APH</Link>
                    <Link to="/profil/jurusan/tkro">TKRO</Link>
                    <Link to="/profil/jurusan/akl">AKL</Link>
                    <Link to="/profil/jurusan/mm">MM</Link>
                    <Link to="/profil/jurusan/rpl">RPL</Link>
                  </div>

                  <div className="mt-1">
                    <hr className="py-0.5" />
                    <Link to="/profil/prestasi">Prestasi</Link>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Berita */}
              <AccordionItem value="berita" className="px-4 py-2 hover:bg-muted rounded-md">
                <AccordionTrigger>Berita</AccordionTrigger>
                <AccordionContent className="pl-2 flex flex-col gap-1.5">
                  <Link to="/berita/sekolah">Berita Sekolah</Link>
                  <Link to="/berita/pengumuman">Pengumuman</Link>
                </AccordionContent>
              </AccordionItem>

              {/* GTK */}
              <AccordionItem value="gtk" className="px-4 py-2 hover:bg-muted rounded-md">
                <AccordionTrigger>GTK</AccordionTrigger>
                <AccordionContent className="pl-2 flex flex-col gap-1.5">
                  <Link to="/gtk/guru">Guru</Link>
                  <Link to="/gtk/tenaga-kependidikan">Tenaga Kependidikan</Link>
                </AccordionContent>
              </AccordionItem>

              {/* Siswa */}
              <AccordionItem value="siswa" className="px-4 py-2 hover:bg-muted rounded-md">
                <AccordionTrigger>Siswa</AccordionTrigger>
                <AccordionContent className="pl-2 flex flex-col gap-1.5">
                  <Link to="/siswa/data">Data Siswa</Link>
                  <Link to="/siswa/organisasi-ekskul">Organisasi & Ekstrakurikuler</Link>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* Menu langsung tanpa accordion */}
            <Link to="/alumni" className="px-4 py-2 hover:bg-muted rounded-md">
              Alumni
            </Link>
            <Link to="/galeri" className="px-4 py-2 hover:bg-muted rounded-md">
              Galeri
            </Link>
            <Link to="/dudika" className="px-4 py-2 hover:bg-muted rounded-md">
              Dudika
            </Link>
            <Link to="/kontak" className="px-4">
              <Button className="text-sm mt-2 w-full">Kontak</Button>
            </Link>
          </div>
        )}
      </Container>
    </motion.nav>
  );
};

export default Navbar;
