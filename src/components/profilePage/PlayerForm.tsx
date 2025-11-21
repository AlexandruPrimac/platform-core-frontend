'use client';

import {useForm} from 'react-hook-form';
import {AlertCircle, FileText, Upload, User} from 'lucide-react';
import {useState} from 'react';

interface PlayerFormData {
    displayName: string;
    pfp: string;
    bio: string;
}

interface Props {
    onSubmit: (data: PlayerFormData) => void;
}

export default function PlayerForm({onSubmit}: Props) {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
        watch,
    } = useForm<PlayerFormData>({
        defaultValues: {
            displayName: '',
            pfp: '',
            bio: '',
        },
    });

    const [imagePreview, setImagePreview] = useState('');

    const handleImageUrlChange = (url: string) => {
        setImagePreview(url);
    };

    const onFormSubmit = async (data: PlayerFormData) => {
        await onSubmit(data);
    };

    return (
        <div
            className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0f0a1a] via-[#1a0f2e] to-[#0f0a1a] p-4">
            <div className="w-full max-w-lg">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-balance mb-3 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                        Complete Your Profile
                    </h1>
                    <p className="text-muted-foreground">
                        Set up your player profile to get started
                    </p>
                </div>

                {/* Form Container */}
                <form
                    onSubmit={handleSubmit(onFormSubmit)}
                    className="glass-effect rounded-2xl p-8 space-y-6"
                >
                    {/* Display Name Field */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            <User className="w-4 h-4 text-primary"/>
                            Display Name
                        </label>
                        <input
                            {...register('displayName', {
                                required: 'Display name is required',
                                minLength: {
                                    value: 3,
                                    message: 'Display name must be at least 3 characters',
                                },
                                maxLength: {
                                    value: 16,
                                    message: 'Display name must not exceed 16 characters',
                                },
                            })}
                            type="text"
                            placeholder="Enter your gaming name"
                            className={`w-full px-4 py-3 rounded-lg bg-secondary/20 border-2 transition-colors ${
                                errors.displayName
                                    ? 'border-red-500/50 focus:border-red-500'
                                    : 'border-primary/30 focus:border-primary'
                            } text-foreground placeholder-muted-foreground focus:outline-none focus:bg-secondary/30`}
                        />
                        {errors.displayName && (
                            <div className="flex items-center gap-2 text-sm text-red-400">
                                <AlertCircle className="w-4 h-4"/>
                                {errors.displayName.message}
                            </div>
                        )}
                    </div>

                    {/* Profile Picture Field */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            <Upload className="w-4 h-4 text-accent"/>
                            Profile Picture Avatar URL (Optional)
                        </label>
                        <input
                            {...register('pfp', {
                                pattern: {
                                    value: /^(https?:\/\/.+|)$/,
                                    message: 'Please enter a valid URL',
                                },
                            })}
                            type="url"
                            placeholder="https://example.com/image.jpg"
                            onChange={(e) => handleImageUrlChange(e.target.value)}
                            className={`w-full px-4 py-3 rounded-lg bg-secondary/20 border-2 transition-colors ${
                                errors.pfp
                                    ? 'border-red-500/50 focus:border-red-500'
                                    : 'border-primary/30 focus:border-primary'
                            } text-foreground placeholder-muted-foreground focus:outline-none focus:bg-secondary/30`}
                        />
                        {errors.pfp && (
                            <div className="flex items-center gap-2 text-sm text-red-400">
                                <AlertCircle className="w-4 h-4"/>
                                {errors.pfp.message}
                            </div>
                        )}

                        {/* Image Preview */}
                        {imagePreview && (
                            <div className="mt-3 flex justify-center">
                                <div
                                    className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-primary/50">
                                    <img
                                        src={imagePreview || "/placeholder.svg"}
                                        alt="Profile preview"
                                        className="w-full h-full object-cover"
                                        onError={() => setImagePreview('')}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bio Field */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            <FileText className="w-4 h-4 text-secondary"/>
                            Bio (Optional)
                        </label>
                        <textarea
                            {...register('bio', {
                                maxLength: {
                                    value: 150,
                                    message: 'Bio must not exceed 150 characters',
                                },
                            })}
                            placeholder="Tell other players about yourself..."
                            rows={4}
                            className={`w-full px-4 py-3 rounded-lg bg-secondary/20 border-2 transition-colors resize-none ${
                                errors.bio
                                    ? 'border-red-500/50 focus:border-red-500'
                                    : 'border-primary/30 focus:border-primary'
                            } text-foreground placeholder-muted-foreground focus:outline-none focus:bg-secondary/30`}
                        />
                        {errors.bio && (
                            <div className="flex items-center gap-2 text-sm text-red-400">
                                <AlertCircle className="w-4 h-4"/>
                                {errors.bio.message}
                            </div>
                        )}
                        <p className="text-xs text-muted-foreground">
                            {150 - (watch('bio')?.length || 0)} characters remaining
                        </p>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-primary to-accent font-semibold text-foreground hover:from-primary/90 hover:to-accent/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-8"
                    >
                        {isSubmitting ? 'Saving...' : 'Save Profile'}
                    </button>
                </form>

                {/* Footer Note */}
                <p className="text-center text-xs text-muted-foreground mt-6">
                    You can update your profile anytime from your account settings
                </p>
            </div>
        </div>
    );
}
