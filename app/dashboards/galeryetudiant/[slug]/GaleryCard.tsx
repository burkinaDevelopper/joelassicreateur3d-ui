"use client"
import React, { useEffect, useState, Fragment} from 'react'
import {
  BookmarkIcon,
  EllipsisVerticalIcon,
  HeartIcon,
  MicrophoneIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import { Avatar, Button, Card, Input, Tag } from "@/components/ui";
import dayjs from 'dayjs';
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import { useStoreGaley } from '../../../stores/galery';
import axios from 'axios';
import { useToast } from '../../../hooks/useToast';
import clsx from "clsx";
import Update from './Update';


type Item = {
  id: any;
  name?: string;
  url: string;
  path: string;
  created_at: string;
  student: string;
}

export default function GaleryCard({galeryEtudiant,slug}:{galeryEtudiant: Item,slug:string}) {
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  return (
    <Card className="flex w-full max-w-sm flex-col p-4 sm:w-80">
        <div className="flex items-center justify-between p-4">
            <div className="flex min-w-0 items-center space-x-3">
                {galeryEtudiant?.name && (
                    <p className="dark:text-dark-100 truncate font-medium text-gray-800">
                        {galeryEtudiant.name}
                    </p>
                )}
            </div>
            <ActionMenu item={galeryEtudiant}
            slug={slug}
             onEdit={() => setIsUpdateOpen(true)} />  
        </div>
        <div>
            <img
            className="h-80 w-full rounded-lg object-cover object-center"
            src={galeryEtudiant?.url}
            alt={galeryEtudiant?.name || 'Image de fond'}
            />
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
            <Tag className="min-w-0 truncate">Etudiant:{galeryEtudiant?.student}</Tag>
            <p className="dark:text-dark-300 shrink-0 text-xs text-gray-400">
                {galeryEtudiant?.created_at && dayjs(galeryEtudiant?.created_at).format("DD/MM/YYYY")}
            </p>
        </div>
        <Update
        item={galeryEtudiant}
        slug={slug}
        isOpen={isUpdateOpen}
        onClose={() => setIsUpdateOpen(false)}
        />
    </Card>
  )
}


function ActionMenu({onEdit,item,slug}:
    {onEdit:()=>void, item:any,slug:string}) {
    const {showSuccess, showError, showInfo, showWarning, showPromise} = useToast();
    const getGaleryEtudiants = useStoreGaley((s) => s.getGaleryEtudiants);

     const onDelete = async () => 
        {
            await axios.delete(`/api/galery-etudiants/delete/${item?.id}`, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            })
            .then(function (response) {
                // Vider le formulaire après succès
                console.log(response);
                if(response?.status === 201){
                   getGaleryEtudiants(slug);
                  
                    close(); // Fermer le modal
                    showSuccess(response?.data?.message || 'Organisation created successfully');
                }
            })
            .catch(function (error) {
                const apiError = error?.response?.data?.error;
                showError(typeof apiError === 'string' ? apiError : 'Error creating organization');
                console.log(error);
            })
            
        };
  return (
    <Menu as="div" className="relative inline-block text-left">
      <MenuButton
        as={Button}
        variant="flat"
        isIcon
        className="size-7 rounded-full ltr:-mr-1.5 rtl:-ml-1.5"
      >
        <EllipsisVerticalIcon className="size-4.5" />
      </MenuButton>
      <Transition
        as={Fragment}
        enter="transition ease-out"
        enterFrom="opacity-0 translate-y-2"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-2"
      >
        <MenuItems className="dark:border-dark-500 dark:bg-dark-700 absolute z-100 mt-1.5 min-w-[10rem] rounded-lg border border-gray-300 bg-white py-1 shadow-lg shadow-gray-200/50 outline-hidden focus-visible:outline-hidden ltr:right-0 rtl:left-0 dark:shadow-none">
          <MenuItem>
            {({ focus }) => (
              <button
                onClick={onEdit}
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                )}
              >
                <span>Modifier</span>
              </button>
            )}
          </MenuItem>
        

          <hr className="border-gray-150 dark:border-dark-500 mx-3 my-1.5 h-px" />

          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                )}
                onClick={onDelete}
              >
                <span>Supprimer</span>
              </button>
            )}
          </MenuItem>
        </MenuItems>
      </Transition>
    </Menu>
  );
}
