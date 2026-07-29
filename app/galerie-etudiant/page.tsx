"use client";
import React, { useEffect } from 'react'
import Link from 'next/link'
import Footer from '../components/home/Footer'
import AnnouncementBar from '../components/home/AnnouncementBar'
import Navbar from '../components/home/Navbar'
import { useStoreGaley } from '../stores/galery';

export interface Album {
  id: any;
  title?: string;
  url: string;
  path: string;
  created_at: string;
  galery_etudiants_count: number;
  description: string;
  slug: string;
}

export default function page() {
    const albumsPublic = useStoreGaley((s) => s.albumsPublic);
    const getAlbumsPublic = useStoreGaley((s) => s.getAlbumsPublic);

    useEffect(() => {
    void getAlbumsPublic();
    }, [getAlbumsPublic]);

  return (
    <div className="min-h-screen bg-[#0E0E0E]">
          <AnnouncementBar />
          <Navbar />
          <main className="max-w-screen-xl mx-auto px-4 py-10 lg:py-14">
            <h1 className="text-white text-2xl lg:text-3xl font-black mb-6">
              Galerie <span className="text-[#F0B90B]">Étudiant</span>
            </h1>

            {albumsPublic.length === 0 ? (
              <p className="text-zinc-400 text-center py-20">Aucun album pour le moment.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {albumsPublic.map((album: Album) => (
                  <Link key={album.id} href={`/galerie-etudiant/${album.slug}`}>
                    <div className="bg-[#1A1A1A] rounded-lg overflow-hidden border border-[#2A2A2A] hover:border-[#F0B90B]/40 transition-colors group flex flex-col cursor-pointer h-full">
                      <div className="relative aspect-4/3 overflow-hidden">
                        <img
                          src={album.url}
                          alt={album.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 flex flex-col flex-1">
                        <h3 className="text-white text-sm font-semibold leading-tight mb-1 line-clamp-2">
                          {album.title}
                        </h3>
                        {album.description && (
                          <p className="text-zinc-500 text-xs line-clamp-2 mb-3 flex-1">
                            {album.description}
                          </p>
                        )}
                        <p className="text-zinc-500 text-[11px] uppercase tracking-wide">
                          {album.galery_etudiants_count} photo{album.galery_etudiants_count > 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </main>
          <Footer />
    </div>
  )
}
