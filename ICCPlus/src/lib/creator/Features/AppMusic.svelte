<Dialog
    bind:open
    escapeKeyAction="close"
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title class="text-left dialog-title" tabindex={0} autofocus>
        Music & Sound Effects
    </Title>
    <Content>
        <div class="row p-2">
            <!-- Tab buttons -->
            <div class="col-12 d-row mb-3" style="gap: 8px;">
                <Button variant={activeTab === 'music' ? 'raised' : 'outlined'} onclickcapture={() => activeTab = 'music'}>
                    <Label>Music Tracks</Label>
                </Button>
                <Button variant={activeTab === 'sfx' ? 'raised' : 'outlined'} onclickcapture={() => activeTab = 'sfx'}>
                    <Label>Sound Effects</Label>
                </Button>
            </div>

            {#if activeTab === 'music'}
                <!-- Music Tracks Section -->
                <div class="col-12 mb-3">
                    <div class="d-row align-center" style="gap: 12px;">
                        <Button variant="raised" onclickcapture={() => musicFileInput.click()}>
                            <Label>Upload Audio File</Label>
                        </Button>
                        <Button variant="raised" onclickcapture={addYoutubeTrackFromPrompt}>
                            <Label>Add YouTube Audio URL</Label>
                        </Button>
                        <input bind:this={musicFileInput} type="file" accept="audio/*" onchange={handleMusicUpload} style="display:none" />
                        <FormField>
                            <Checkbox bind:checked={() => settings.autoPlay, (v) => settings.autoPlay = v} />
                            {#snippet label()}Auto-play on open{/snippet}
                        </FormField>
                    </div>
                </div>

                <div class="col-12 mb-3">
                    <div class="d-row align-center" style="gap: 12px;">
                        <span style="font-weight: 500;">Playback Mode:</span>
                        <select bind:value={settings.playbackMode} style="padding: 6px 12px; border-radius: 4px; border: 1px solid var(--app-border, #ccc); background: var(--app-input-bg, #f5f5f5); color: var(--app-text, inherit);">
                            <option value="ordered">Ordered</option>
                            <option value="loop-all">Loop All</option>
                            <option value="loop-one">Loop One</option>
                            <option value="shuffle">Shuffle</option>
                        </select>
                    </div>
                </div>

                {#if settings.tracks.length === 0}
                    <div class="col-12 py-3" style="text-align: center; opacity: 0.6;">
                        No music tracks added. Upload an audio file or add a YouTube URL to get started.
                    </div>
                {/if}

                {#each settings.tracks as track, i (track.id)}
                    <div class="col-12 mb-2">
                        <Card>
                            <CardContent>
                                <div class="row align-center gy-2">
                                    <div class="col-1" style="text-align: center; font-weight: 500;">
                                        #{track.order + 1}
                                    </div>
                                    <div class="col-sm-3 col-12">
                                        <Textfield bind:value={track.name} label="Track Name" variant="filled" class="w-100" />
                                        <div class="pt-1" style="font-size: 12px; opacity: 0.72;">
                                            Source: {getTrackSourceType(track) === 'youtube' ? 'YouTube' : 'Audio'}
                                        </div>
                                    </div>
                                    <div class="col-sm-3 col-12">
                                        <div style="padding: 0 8px;">
                                            <span style="font-size: 12px;">Volume: {track.volume}%</span>
                                            <Slider bind:value={track.volume} min={0} max={100} step={1} />
                                        </div>
                                    </div>
                                    <div class="col-sm-3 col-12">
                                        <div style="padding: 0 8px;">
                                            <span style="font-size: 12px;">Pitch: {track.pitch.toFixed(2)}x</span>
                                            <Slider bind:value={track.pitch} min={0.5} max={2.0} step={0.05} />
                                        </div>
                                    </div>
                                    <div class="col-sm-2 col-12 d-row" style="gap: 4px; justify-content: flex-end;">
                                        <IconButton onclickcapture={() => previewTrack(track)} size="button" aria-label="Preview">
                                            <i class="mdi mdi-play"></i>
                                        </IconButton>
                                        {#if i > 0}
                                            <IconButton onclickcapture={() => moveTrack(i, -1)} size="button" aria-label="Move Up">
                                                <i class="mdi mdi-chevron-up"></i>
                                            </IconButton>
                                        {/if}
                                        {#if i < settings.tracks.length - 1}
                                            <IconButton onclickcapture={() => moveTrack(i, 1)} size="button" aria-label="Move Down">
                                                <i class="mdi mdi-chevron-down"></i>
                                            </IconButton>
                                        {/if}
                                        <IconButton onclickcapture={() => removeTrack(i)} size="button" aria-label="Delete">
                                            <i class="mdi mdi-delete-forever"></i>
                                        </IconButton>
                                    </div>
                                </div>
                                {#if canEditTrackData(track)}
                                    <div class="row mt-2">
                                        <div class="col-12">
                                            <Textfield
                                                bind:value={() => getEditableTrackData(track), (v) => setEditableTrackData(track, v)}
                                                label={getTrackSourceType(track) === 'youtube' ? 'YouTube Video URL or ID' : 'Audio File URL'}
                                                variant="filled"
                                                class="w-100"
                                            />
                                        </div>
                                    </div>
                                {/if}
                            </CardContent>
                        </Card>
                    </div>
                {/each}

            {:else}
                <!-- Sound Effects Section -->
                <div class="col-12 mb-3">
                    <Button variant="raised" onclickcapture={() => sfxFileInput.click()}>
                        <Label>Upload Sound Effect</Label>
                    </Button>
                    <input bind:this={sfxFileInput} type="file" accept="audio/*" onchange={handleSfxUpload} style="display:none" />
                </div>

                {#if settings.soundEffects.length === 0}
                    <div class="col-12 py-3" style="text-align: center; opacity: 0.6;">
                        No sound effects added. Upload an audio file to get started.
                    </div>
                {/if}

                {#each settings.soundEffects as sfx, i (sfx.id)}
                    <div class="col-12 mb-2">
                        <Card>
                            <CardContent>
                                <div class="row align-center gy-2">
                                    <div class="col-sm-2 col-12">
                                        <Textfield bind:value={sfx.id} label="SFX ID" variant="filled" class="w-100" />
                                    </div>
                                    <div class="col-sm-3 col-12">
                                        <Textfield bind:value={sfx.name} label="Name" variant="filled" class="w-100" />
                                    </div>
                                    <div class="col-sm-3 col-12">
                                        <div style="padding: 0 8px;">
                                            <span style="font-size: 12px;">Volume: {sfx.volume}%</span>
                                            <Slider bind:value={sfx.volume} min={0} max={100} step={1} />
                                        </div>
                                    </div>
                                    <div class="col-sm-2 col-12">
                                        <div style="padding: 0 8px;">
                                            <span style="font-size: 12px;">Pitch: {sfx.pitch.toFixed(2)}x</span>
                                            <Slider bind:value={sfx.pitch} min={0.5} max={2.0} step={0.05} />
                                        </div>
                                    </div>
                                    <div class="col-sm-2 col-12 d-row" style="gap: 4px; justify-content: flex-end;">
                                        <IconButton onclickcapture={() => previewSfx(sfx)} size="button" aria-label="Preview">
                                            <i class="mdi mdi-play"></i>
                                        </IconButton>
                                        <IconButton onclickcapture={() => removeSfx(i)} size="button" aria-label="Delete">
                                            <i class="mdi mdi-delete-forever"></i>
                                        </IconButton>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                {/each}
            {/if}
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

<script lang="ts">
    import { app, extractYouTubeVideoId, snackbarVariables } from '$lib/store/store.svelte';
    import type { MusicTrack, SoundEffect } from '$lib/store/types';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import Textfield from '@smui/textfield';
    import Checkbox from '@smui/checkbox';
    import FormField from '@smui/form-field';
    import IconButton from '@smui/icon-button';
    import Slider from '@smui/slider';
    import { untrack } from 'svelte';

    let { open, onclose }: { open: boolean; onclose: () => void } = $props();

    let activeTab = $state<'music' | 'sfx'>('music');
    let musicFileInput: HTMLInputElement;
    let sfxFileInput: HTMLInputElement;
    let previewAudio: HTMLAudioElement | null = null;

    // Ensure musicSettings exists
    if (!app.musicSettings) {
        app.musicSettings = {
            tracks: [],
            soundEffects: [],
            playbackMode: 'loop-all',
            autoPlay: false,
        };
    }
    let settings = app.musicSettings;

    $effect(() => {
        if (!open) return;
        untrack(() => {
            normalizeAllTracks();
        });
    });

    function generateId(): string {
        return Math.random().toString(36).substring(2, 10);
    }

    function getTrackSourceType(track: MusicTrack): 'audio' | 'youtube' {
        if (track.sourceType === 'audio' || track.sourceType === 'youtube') return track.sourceType;
        return extractYouTubeVideoId(track.data) ? 'youtube' : 'audio';
    }

    function normalizeTrackData(track: MusicTrack): string {
        const sourceType = getTrackSourceType(track);
        const raw = String(track.data ?? '').trim();
        if (sourceType === 'youtube') {
            return extractYouTubeVideoId(raw) || raw;
        }
        return raw;
    }

    function normalizeTrack(track: MusicTrack, index: number) {
        track.sourceType = getTrackSourceType(track);
        track.data = normalizeTrackData(track);
        track.order = index;
        track.volume = Number.isFinite(Number(track.volume)) ? Number(track.volume) : 100;
        track.pitch = Number.isFinite(Number(track.pitch)) ? Number(track.pitch) : 1;
        if (!Array.isArray(track.legacyBgmTargets)) track.legacyBgmTargets = [];
        track.legacyBgmTargets = Array.from(new Set(track.legacyBgmTargets.filter((id) => typeof id === 'string' && id !== '')));
    }

    function normalizeAllTracks() {
        for (let i = 0; i < settings.tracks.length; i += 1) {
            normalizeTrack(settings.tracks[i], i);
        }
    }

    function canEditTrackData(track: MusicTrack) {
        const sourceType = getTrackSourceType(track);
        if (sourceType === 'youtube') return true;
        const data = String(track.data ?? '');
        if (data.startsWith('data:') || data.startsWith('blob:')) return false;
        return data.startsWith('http://') || data.startsWith('https://');
    }

    function getEditableTrackData(track: MusicTrack) {
        if (getTrackSourceType(track) === 'youtube') {
            const id = extractYouTubeVideoId(track.data);
            return id || String(track.data ?? '');
        }
        return String(track.data ?? '');
    }

    function setEditableTrackData(track: MusicTrack, value: string) {
        const sourceType = getTrackSourceType(track);
        if (sourceType === 'youtube') {
            const id = extractYouTubeVideoId(value);
            track.data = id || String(value ?? '').trim();
        } else {
            track.data = String(value ?? '').trim();
        }
        syncLegacyTrackTargets(track);
    }

    function collectLegacyTargetEntityMap() {
        const map = new Map<string, any>();
        const scanRows = (rows: any[]) => {
            for (let i = 0; i < rows.length; i += 1) {
                const row = rows[i];
                if (!row || !Array.isArray(row.objects)) continue;
                for (let j = 0; j < row.objects.length; j += 1) {
                    const choice = row.objects[j];
                    if (choice && typeof choice.id === 'string') map.set(choice.id, choice);
                    if (!choice || !Array.isArray(choice.addons)) continue;
                    for (let k = 0; k < choice.addons.length; k += 1) {
                        const addon = choice.addons[k];
                        if (addon && typeof addon.id === 'string') map.set(addon.id, addon);
                    }
                }
            }
        };
        scanRows(app.rows || []);
        scanRows(app.backpack || []);
        return map;
    }

    function syncLegacyTrackTargets(track: MusicTrack) {
        if (!Array.isArray(track.legacyBgmTargets) || track.legacyBgmTargets.length === 0) return;
        const sourceType = getTrackSourceType(track);
        const data = normalizeTrackData(track);
        if (!data) return;
        track.sourceType = sourceType;
        track.data = data;
        const targetMap = collectLegacyTargetEntityMap();
        for (let i = 0; i < track.legacyBgmTargets.length; i += 1) {
            const targetId = track.legacyBgmTargets[i];
            const target = targetMap.get(targetId);
            if (!target) continue;
            target.setBgmIsOn = true;
            target.bgmId = data;
            if (sourceType === 'audio') {
                target.useAudioURL = true;
            } else {
                delete target.useAudioURL;
            }
        }
    }

    function addYoutubeTrackFromPrompt() {
        const raw = window.prompt('Enter YouTube video URL or ID');
        if (!raw) return;
        const id = extractYouTubeVideoId(raw);
        if (!id) {
            snackbarVariables.labelText = 'Invalid YouTube URL/ID.';
            snackbarVariables.isOpen = true;
            return;
        }
        const track: MusicTrack = {
            id: generateId(),
            name: `YouTube ${id}`,
            data: id,
            sourceType: 'youtube',
            legacyBgmTargets: [],
            volume: 100,
            pitch: 1.0,
            order: settings.tracks.length,
        };
        settings.tracks.push(track);
    }

    function handleMusicUpload(e: Event) {
        const input = e.target as HTMLInputElement;
        if (!input.files?.length) return;
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = () => {
            const track: MusicTrack = {
                id: generateId(),
                name: file.name.replace(/\.[^/.]+$/, ''),
                data: reader.result as string,
                sourceType: 'audio',
                legacyBgmTargets: [],
                volume: 100,
                pitch: 1.0,
                order: settings.tracks.length,
            };
            settings.tracks.push(track);
        };
        reader.readAsDataURL(file);
        input.value = '';
    }

    function handleSfxUpload(e: Event) {
        const input = e.target as HTMLInputElement;
        if (!input.files?.length) return;
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = () => {
            const sfx: SoundEffect = {
                id: 'sfx_' + generateId(),
                name: file.name.replace(/\.[^/.]+$/, ''),
                data: reader.result as string,
                volume: 100,
                pitch: 1.0,
            };
            settings.soundEffects.push(sfx);
        };
        reader.readAsDataURL(file);
        input.value = '';
    }

    function removeTrack(index: number) {
        settings.tracks.splice(index, 1);
        for (let i = 0; i < settings.tracks.length; i++) {
            settings.tracks[i].order = i;
        }
    }

    function removeSfx(index: number) {
        settings.soundEffects.splice(index, 1);
    }

    function moveTrack(index: number, direction: number) {
        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= settings.tracks.length) return;
        const temp = settings.tracks[index];
        settings.tracks[index] = settings.tracks[newIndex];
        settings.tracks[newIndex] = temp;
        settings.tracks[index].order = index;
        settings.tracks[newIndex].order = newIndex;
    }

    function previewTrack(track: MusicTrack) {
        const sourceType = getTrackSourceType(track);
        if (sourceType === 'youtube') {
            const id = extractYouTubeVideoId(track.data);
            if (!id) {
                snackbarVariables.labelText = 'Invalid YouTube ID.';
                snackbarVariables.isOpen = true;
                return;
            }
            window.open(`https://www.youtube.com/watch?v=${id}`, '_blank', 'noopener,noreferrer');
            return;
        }
        stopPreview();
        previewAudio = new Audio(track.data);
        previewAudio.volume = Math.max(0, Math.min(1, track.volume / 100));
        previewAudio.playbackRate = track.pitch;
        previewAudio.play().catch(e => console.warn('Preview failed:', e));
    }

    function previewSfx(sfx: SoundEffect) {
        stopPreview();
        previewAudio = new Audio(sfx.data);
        previewAudio.volume = Math.max(0, Math.min(1, sfx.volume / 100));
        previewAudio.playbackRate = sfx.pitch;
        previewAudio.play().catch(e => console.warn('Preview failed:', e));
    }

    function stopPreview() {
        if (previewAudio) {
            previewAudio.pause();
            previewAudio = null;
        }
    }
</script>
