import {useForm} from "react-hook-form";
import {useRegisterGame} from "../../hooks/games/useGameRegistry.ts";
import {Loader2, Upload} from "lucide-react";
import type {RegisterGameRequest} from "../../model/games/gameRegistry.ts";

interface Props {
    onSuccess: () => void;
}

export default function RegisterGameForm({onSuccess}: Props) {
    const {register, handleSubmit, formState: {errors}} = useForm<RegisterGameRequest>();
    const {mutate: registerGame, isPending} = useRegisterGame();

    const onSubmit = (data: RegisterGameRequest) => {
        registerGame(data, {
            onSuccess: () => onSuccess()
        });
    };

    return (
        <div className="glass-effect p-8 rounded-2xl border border-primary/20">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">Game Name</label>
                        <input {...register("name", {required: true})}
                               className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                               placeholder="e.g. Super Chess"/>
                        {errors.name && <span className="text-red-400 text-xs">Name is required</span>}
                    </div>

                    {/* Genre */}
                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">Genre</label>
                        <select
                            {...register("genre", {required: true})}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                        >
                            <option value="STRATEGY" className="bg-gray-900 text-white">Strategy</option>
                            <option value="ACTION" className="bg-gray-900 text-white">Action</option>
                            <option value="PUZZLE" className="bg-gray-900 text-white">Puzzle</option>
                            <option value="PARTY" className="bg-gray-900 text-white">Party</option>
                            <option value="FAMILY" className="bg-gray-900 text-white">Family</option>
                            <option value="CARD-BASED" className="bg-gray-900 text-white">Card Based</option>
                            <option value="LOGIC" className="bg-gray-900 text-white">Logic</option>
                            <option value="TRIVIA" className="bg-gray-900 text-white">Trivia</option>
                        </select>
                    </div>
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">Description</label>
                    <textarea {...register("description", {required: true})} rows={3}
                              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                              placeholder="Brief summary..."/>
                </div>

                {/* Rules */}
                <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">Game Rules</label>
                    <textarea {...register("rules", {required: true})} rows={5}
                              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none font-mono text-sm"
                              placeholder="Markdown supported..."/>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Price */}
                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">Price (€)</label>
                        <input type="number" step="0.01" {...register("price", {required: true, min: 0})}
                               className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"/>
                    </div>

                    {/* Icon URL */}
                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">Icon URL</label>
                        <div className="relative">
                            <input {...register("iconUrl")}
                                   className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:border-primary outline-none"
                                   placeholder="https://..."/>
                            <Upload className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground"/>
                        </div>
                    </div>
                </div>

                {/* RabbitMQ Config */}
                <div className="p-4 bg-secondary/10 rounded-xl border border-secondary/20">
                    <h3 className="text-sm font-bold text-secondary mb-3 uppercase tracking-wider">Technical
                        Configuration</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs text-muted-foreground mb-1">Inbound Queue (From
                                Platform)</label>
                            <input {...register("inboundChannel", {required: true})}
                                   className="w-full bg-black/20 border border-white/5 rounded px-3 py-1 text-sm font-mono text-green-400"
                                   placeholder="game.mygame.in"/>
                        </div>
                        <div>
                            <label className="block text-xs text-muted-foreground mb-1">Outbound Queue (To
                                Platform)</label>
                            <input {...register("outboundChannel", {required: true})}
                                   className="w-full bg-black/20 border border-white/5 rounded px-3 py-1 text-sm font-mono text-blue-400"
                                   placeholder="game.mygame.out"/>
                        </div>
                    </div>
                </div>

                <button disabled={isPending} type="submit"
                        className="w-full bg-gradient-to-r from-primary to-accent text-black font-bold py-3 rounded-xl hover:opacity-90 transition-all flex justify-center items-center gap-2">
                    {isPending && <Loader2 className="animate-spin"/>}
                    Submit Game
                </button>
            </form>
        </div>
    );
}