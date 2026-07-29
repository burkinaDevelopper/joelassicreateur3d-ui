"use client"
import React, { use, useEffect } from 'react'
import Header from './Header'
import { useStoreGaley } from '../../../stores/galery';
import GaleryCard from './GaleryCard';


type Item = {
  id: string;
  name?: string;
  url: string;
  path: string;
  created_at: string;
  student: string;
}
export default function page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params)
    const getGaleryEtudiants = useStoreGaley((s) => s.getGaleryEtudiants);
    const galeryEtudiants= useStoreGaley((s) => s.galeryEtudiants);

    useEffect(() => {
    void getGaleryEtudiants(slug);
    }, [getGaleryEtudiants]);
    console.log(galeryEtudiants);
  return (
    <div className="transition-content w-full px-(--margin-x) pt-0 lg:pt-0">
        <Header slug={slug} />
        <div className="flex grow flex-wrap p-4 gap-2">
            {galeryEtudiants && 
            galeryEtudiants.map((galeryEtudiant:Item)=>(
             <GaleryCard key={galeryEtudiant.id} 
             galeryEtudiant={galeryEtudiant}
             slug={slug}
              />
            ))}
        </div>
    </div>
  )
}
