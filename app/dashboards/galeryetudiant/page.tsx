"use client"
import React, { useEffect } from 'react'
import Header from './Header'
import { useStoreGaley } from '../../stores/galery';
import { HRTable } from './HRTable';

export default function page() {
    // const getGaleryEtudiants = useStoreGaley((s) => s.getGaleryEtudiants);
    // const galeryEtudiants = useStoreGaley((s) => s.galeryEtudiants);
    const getAlbums = useStoreGaley((s) => s.getAlbums);
    const albums = useStoreGaley((s) => s.albums);
    

    useEffect(() => {
    void getAlbums();
    }, [getAlbums]);

    console.log(getAlbums);
  return (
    <div className="transition-content w-full px-(--margin-x) pt-0 lg:pt-0">
        <Header />
        <HRTable albums={albums} />
    </div>
  )
}
