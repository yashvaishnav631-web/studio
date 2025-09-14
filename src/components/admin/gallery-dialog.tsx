'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

interface GalleryDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onImageSelect: (imageUrl: string, imageHint: string) => void;
}

export function GalleryDialog({ isOpen, onOpenChange, onImageSelect }: GalleryDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Choose from Gallery</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[60vh]">
          <div className="grid grid-cols-2 gap-4 p-4 md:grid-cols-3 lg:grid-cols-4">
            {PlaceHolderImages.map((image) => (
              <div
                key={image.id}
                className="group cursor-pointer overflow-hidden rounded-md border"
                onClick={() => onImageSelect(image.imageUrl, image.imageHint)}
              >
                <div className="relative aspect-video">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                </div>
                <div className="p-2 text-sm">
                  <p className="truncate font-medium">{image.description}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
