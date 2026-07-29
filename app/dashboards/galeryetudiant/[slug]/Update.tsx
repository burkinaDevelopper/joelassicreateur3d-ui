'use client'
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Fragment, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Input } from "@/components/ui";
import axios from 'axios';

import { useRequired } from "../../../hooks/useRequired";
import { Preview } from "../../../components/Preview";
import { useStoreGaley } from "../../../stores/galery";
import { useToast } from "../../../hooks/useToast";


const schema = yup.object({
  name: yup.string().required(),
  student: yup.string().required(),
  image: yup.mixed<File>().notRequired(),
});

type ValidationSchema = yup.InferType<typeof schema>;

type Item = {
  id: any;
  name?: string;
  url: string;
  path: string;
  created_at: string;
  student: string;
}

export default function Update({item, slug, isOpen, onClose}:
    {item:Item, slug:string, isOpen:boolean, onClose:()=>void}) {

    const [count, setCount] = useState("0");
    const [showProgressLogo, setShowProgressLogo] = useState(false);
    const getGaleryEtudiants = useStoreGaley((s) => s.getGaleryEtudiants);

    const {showSuccess, showError, showInfo, showWarning, showPromise} = useToast();

    const { hintText } = useRequired({ hint: "required" });

    const saveRef = useRef(null);

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    useEffect(() => {
        if (isOpen) {
            reset({ name: item?.name, student: item?.student });
        }
    }, [isOpen, item, reset]);

    const onSubmit = async (data: ValidationSchema) =>
        {
           if(!slug || !item?.id) return;

            if (data.image) setShowProgressLogo(true);

            const formData = new FormData();

            if (data.image instanceof File) {
                formData.append('image', data.image);
            }

            formData.append('name', data.name);
            formData.append('student', data.student);

            await axios.put(`/api/galery-etudiants/update/${item.id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
                onUploadProgress: (e:any)=> {
                   let percent = Math.floor(e.progress * 100);
                    setCount(percent.toString());
                },
            })
            .then(function (response) {
                if(response?.status === 201){
                    getGaleryEtudiants(slug);
                    reset();
                    setShowProgressLogo(false);
                    onClose(); // Fermer le modal
                    showSuccess(response?.data?.message || 'Image mise à jour avec succès');
                }
            })
            .catch(function (error) {
                setShowProgressLogo(false);
                const apiError = error?.response?.data?.error;
                showError(typeof apiError === 'string' ? apiError : 'Erreur lors de la mise à jour');
                console.log(error);
            })
            .finally(function () {
                data.image && setShowProgressLogo(false);
            });
        };

  return (
    <Transition appear show={isOpen} as={Fragment}>
        <Dialog
        as="div"
        className="fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden px-4 py-6 sm:px-5"
        onClose={onClose}
        initialFocus={saveRef}
        >
                <TransitionChild
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity dark:bg-black/30" />
                </TransitionChild>

                <TransitionChild
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 scale-95"
                    enterTo="opacity-100 scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 scale-100"
                    leaveTo="opacity-0 scale-95"
                >
                    <DialogPanel className="dark:bg-dark-700 relative flex w-full max-w-lg origin-top flex-col overflow-hidden rounded-lg bg-white transition-all duration-300">
                    <div className="dark:bg-dark-800 flex items-center justify-between rounded-t-lg bg-gray-200 px-4 py-3 sm:px-5">
                        <DialogTitle
                        as="h3"
                        className="dark:text-dark-100 text-base font-medium text-gray-800"
                        >
                        Modifier l'image
                        </DialogTitle>
                        <Button
                        onClick={onClose}
                        variant="flat"
                        isIcon
                        className="size-7 rounded-full ltr:-mr-1.5 rtl:-ml-1.5"
                        >
                        <XMarkIcon className="size-4.5" />
                        </Button>
                    </div>

                    <div className="flex flex-col overflow-y-auto px-4 py-4 sm:px-5">
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <p>
                            {hintText}
                            </p>
                            <div className="mt-4 space-y-5">
                            <Input
                                placeholder="nom de l'image"
                                label="Nom(*)"
                                {...register("name")}
                                error={errors?.name?.message}
                            />
                            <Input
                                placeholder="Etudiant"
                                label="Etudiant(*)"
                                {...register("student")}
                                error={errors?.student?.message}
                            />

                            <div>
                                <Preview
                                label="Image"
                                image={item?.url}
                                onChange={(file) => setValue('image', file || undefined)}
                                showProgress={showProgressLogo}
                                count={count}
                                    />
                                {errors?.image?.message}
                            </div>

                            </div>
                            <div className="mt-4 space-x-3 text-end rtl:space-x-reverse">
                            <Button
                                onClick={onClose}
                                variant="outlined"
                                className="min-w-[7rem] rounded-full"
                                type="button"
                            >
                                Annuler
                            </Button>
                            <Button
                                color="primary"
                                ref={saveRef}
                                className="min-w-[7rem] rounded-full"
                                type="submit"
                            >
                                Enregistrer
                            </Button>
                            </div>
                        </form>
                    </div>
                    </DialogPanel>
                </TransitionChild>
                </Dialog>
    </Transition>
  )
}
