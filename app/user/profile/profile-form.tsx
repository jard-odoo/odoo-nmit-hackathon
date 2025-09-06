'use client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { updateProfile } from "@/lib/actions/user.actions"
import { enhancedProfileSchema } from "@/lib/validators"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSession } from "next-auth/react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { User, Edit } from "lucide-react"
import { useState } from "react"

const ProfileForm = () => {
    const {data:session,update}=useSession()
    const [isEditing, setIsEditing] = useState(false)

    const form= useForm<z.infer<typeof enhancedProfileSchema>>({
        resolver:zodResolver(enhancedProfileSchema),
        defaultValues:{
            name:session?.user?.name ?? '',
            username: (session?.user as any)?.username ?? '',
            bio: (session?.user as any)?.bio ?? '',
            location: (session?.user as any)?.location ?? '',
            avatar: session?.user?.image ?? '',
        },
    });

    const onSubmit=async(values:z.infer<typeof enhancedProfileSchema>)=>{
        const res= await updateProfile(values)
        if(!res.success){
            return toast.error(res.message)
        }

        const newSession={
            ...session,
            user:{
                ...session?.user,
                name:values.name,
                username: values.username,
                bio: values.bio,
                location: values.location
            }
        };
        await update(newSession)
        toast.success(res.message)
        setIsEditing(false)
    }
    
    if (!session?.user) {
        return <div>Loading...</div>
    }

    return (
        <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center pb-2">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                    {session.user.image ? (
                        <img 
                            src={session.user.image} 
                            alt="Profile" 
                            className="w-full h-full rounded-full object-cover"
                        />
                    ) : (
                        <User className="w-12 h-12 text-muted-foreground" />
                    )}
                </div>
                <CardTitle className="flex items-center justify-center gap-2">
                    User Profile
                    <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setIsEditing(!isEditing)}
                    >
                        <Edit className="w-4 h-4" />
                    </Button>
                </CardTitle>
            </CardHeader>
            
            <CardContent>
                {!isEditing ? (
                    // Display Mode
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label className="text-sm font-medium text-muted-foreground">Name</Label>
                                <p className="text-sm font-medium">{session.user.name || 'Not set'}</p>
                            </div>
                            <div>
                                <Label className="text-sm font-medium text-muted-foreground">Username</Label>
                                <p className="text-sm font-medium">{(session.user as any)?.username || 'Not set'}</p>
                            </div>
                        </div>
                        
                        <div>
                            <Label className="text-sm font-medium text-muted-foreground">Email</Label>
                            <p className="text-sm font-medium">{session.user.email}</p>
                        </div>
                        
                        <div>
                            <Label className="text-sm font-medium text-muted-foreground">Location</Label>
                            <p className="text-sm font-medium">{(session.user as any)?.location || 'Not set'}</p>
                        </div>
                        
                        <div>
                            <Label className="text-sm font-medium text-muted-foreground">Bio</Label>
                            <p className="text-sm">{(session.user as any)?.bio || 'No bio added yet'}</p>
                        </div>
                    </div>
                ) : (
                    // Edit Mode
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name *</Label>
                                <Input
                                    id="name"
                                    {...form.register('name')}
                                    placeholder="Your full name"
                                />
                                {form.formState.errors.name && (
                                    <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                                )}
                            </div>
                            
                            <div className="space-y-2">
                                <Label htmlFor="username">Username</Label>
                                <Input
                                    id="username"
                                    {...form.register('username')}
                                    placeholder="@yourusername"
                                />
                                {form.formState.errors.username && (
                                    <p className="text-sm text-destructive">{form.formState.errors.username.message}</p>
                                )}
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="location">Location</Label>
                            <Input
                                id="location"
                                {...form.register('location')}
                                placeholder="City, State/Country"
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Textarea
                                id="bio"
                                {...form.register('bio')}
                                placeholder="Tell others about yourself..."
                                rows={3}
                            />
                            {form.formState.errors.bio && (
                                <p className="text-sm text-destructive">{form.formState.errors.bio.message}</p>
                            )}
                        </div>
                        
                        <div className="flex gap-2 pt-4">
                            <Button 
                                type="submit" 
                                disabled={form.formState.isSubmitting}
                                className="flex-1"
                            >
                                {form.formState.isSubmitting ? 'Updating...' : 'Update Profile'}
                            </Button>
                            <Button 
                                type="button" 
                                variant="outline"
                                onClick={() => setIsEditing(false)}
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                )}
            </CardContent>
        </Card>
    )
}

export default ProfileForm