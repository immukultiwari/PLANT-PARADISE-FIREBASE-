"use client"

import { FileUpload } from "@/components/file-upload"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useFormStatus } from "react-dom"
import { useActionState, useEffect, useRef, useState } from "react"
import { diagnosePlantAction, type FormState } from "./actions"
import { useToast } from "@/hooks/use-toast"
import { HeartPulse, Loader2 } from "lucide-react"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Diagnosing...
        </>
      ) : (
        "Diagnose Plant Health"
      )}
    </Button>
  )
}

const initialState: FormState = {
  message: "",
}

export default function DiagnoseClientPage() {
  const [formState, formAction] = useActionState(diagnosePlantAction, initialState)
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(null)
  const { toast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (formState.message && formState.message !== "success") {
      toast({
        variant: "destructive",
        title: "Diagnosis Failed",
        description: formState.message,
      })
    }
  }, [formState, toast])

  const handleFileChange = (dataUri: string | null) => {
    setPhotoDataUri(dataUri);
    if (formState.data || formState.message) {
      formState.message = "";
      formState.data = undefined;
    }
  };

  return (
    <>
      <Card>
        <form ref={formRef} action={formAction}>
          <CardContent className="p-6">
            <FileUpload onFileChange={handleFileChange} />
            <input type="hidden" name="photoDataUri" value={photoDataUri || ""} />
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      {formState.data && (
        <Card className="animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-3xl">
              <HeartPulse className="size-8 text-primary" />
              Health Diagnosis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">{formState.data.diagnosis}</p>
          </CardContent>
        </Card>
      )}
    </>
  )
}
