<div bind:clientWidth={width} class="ab-0" style={background}>
    <div class="fadeOverlay" style={fadeStyle}></div>
    <div class="s-main" style={mainStyle}>
        {#if app.showMusicPlayer}
            <TopAppBar class="music-player" variant="fixed" >
                <AppBarRow class="music-player--row">
                    <AppBarSection class="px-2 justify-left">
                        <IconButton class="music-player--button" onclickcapture={handlePlayButton} size="button" aria-label="Play">
                            <i class={bgmVariables.bgmIsPlaying ? 'mdi mdi-pause' : 'mdi mdi-play'}></i>
                        </IconButton>
                        <IconButton class="music-player--button" onclickcapture={handleStopButton} size="button" aria-label="Stop">
                            <i class="mdi mdi-stop"></i>
                        </IconButton>
                        <IconButton class="music-player--button" onclickcapture={handleMuteButton} size="button" aria-label="Mute">
                            <i class={app.isMute ? 'mdi mdi-volume-off' : 'mdi mdi-volume-high'}></i>
                        </IconButton>
                        <div class="px-1 music-player--volume" style="max-width: 104px; width: 100%">
                            <Slider bind:value={curVolume} min={0} max={100} step={1} class="mx-2" onpointerdown={handleVolumebarDown} onpointerup={handleVolumebarUp} disabled={app.isMute} />
                        </div>
                        <div class="ps-1" style="max-width:150px; overflow: hidden;">
                            <span class="scrolling-text">
                                {bgmVariables.bgmTitle}
                            </span>
                        </div>
                        <div class="px-1 col music-player--progress-bar">
                            <Slider bind:value={curBgmTime} min={0} max={bgmVariables.curBgmLength || 1} step={1} class="mx-2" onpointerdown={handlePlaybarDown} onpointerup={handlePlaybarUp} />
                        </div>
                        <div class="text-center" style="width: 180px">
                            {bgmTime}
                        </div>
                    </AppBarSection>
                </AppBarRow>
            </TopAppBar>
        {/if}
        {#if pointBarIsOn}
            <TopAppBar class="pointBar" style={pointBar} variant="fixed" color="secondary" >
                <AppBarRow class="justify-center">
                    <AppBarSection class="pointbar-center--viewer">
                        {#each app.pointTypes as point}
                            {#if checkPointEnable(point)}
                                <div class="py-0 justify-center" style={pointBarText}>
                                    <AppPointBar point={point} />
                                </div>
                            {/if}
                        {/each}
                    </AppBarSection>
                </AppBarRow>
            </TopAppBar>
        {/if}
        <div class="container-fluid p-0">
            <div bind:this={mainDiv} class="row gx-0">
                {#each app.rows as row}
                    {#if isElementVisible(row)}
                        <div class={row.width ? 'col-6': 'col-12'}>
                            <AppRow row={row} windowWidth={width} mainDiv={mainDiv} />
                        </div>
                    {/if}
                {/each}
            </div>
        </div>
    </div>
</div>
{#if wordDialog.currentDialog === 'dlgCommon' && typeof wordDialog.cFunc !== 'undefined' && typeof wordDialog.context !== 'undefined'}
    <DlgCommon open={wordDialog.currentDialog === 'dlgCommon'} onclose={() => (wordDialog.currentDialog = 'none')} closeHandler={wordDialog.cFunc} title={wordDialog.title} context={wordDialog.context} isWord={wordDialog.isWord} prevText={wordDialog.prevText} isDeselect={wordDialog.isDeselect} isForced={wordDialog.isForced} />
{/if}
{#if imgDialog.currentDialog === 'appImageUpload' && typeof imgDialog.data !== 'undefined' && typeof imgDialog.imgProp !== 'undefined'}
    <ImageUpload open={imgDialog.currentDialog === 'appImageUpload'} onclose={() => (imgDialog.currentDialog = 'none')} imgObject={imgDialog.data} imgProp={imgDialog.imgProp} isDeselect={dlgVariables.isDeselect} closeHandler={imgDialog.cFunc} />
{/if}
{#if dlgVariables.currentDialog === 'dlgCommon' && typeof dlgVariables.cFunc !== 'undefined' && typeof dlgVariables.context !== 'undefined'}
    <DlgCommon open={dlgVariables.currentDialog === 'dlgCommon'} onclose={() => (dlgVariables.currentDialog = 'none')} closeHandler={dlgVariables.cFunc} title={dlgVariables.title} context={dlgVariables.context} isWord={dlgVariables.isWord} />
{:else if dlgVariables.currentDialog === 'selectDialog' && typeof dlgVariables.choice !== 'undefined' && typeof dlgVariables.func !== 'undefined'}
    <ObjectSelectDialog open={dlgVariables.currentDialog === 'selectDialog'} onclose={() => (dlgVariables.currentDialog = 'none')} submit={dlgVariables.func} changeNum={dlgVariables.choice.multipleUseVariable} minVal={dlgVariables.choice.numMultipleTimesMinus} maxVal={dlgVariables.choice.numMultipleTimesPluss} />
{/if}
<Tooltip />

<script lang="ts">
    import IconButton from '@smui/icon-button';
    import Slider from '@smui/slider';
    import Tooltip from '$lib/custom/tooltip';
    import TopAppBar, { Row as AppBarRow, Section as AppBarSection } from '@smui/top-app-bar';
    import { app as appRaw, dlgVariables, bgmVariables, checkPointEnable, hexToRgba, musicPlayer, wordDialog, imgDialog, isElementVisible, wrapAudioPlayer, getExpressionProxy } from '$lib/store/store.svelte';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
    import AppPointBar from './AppPointBar.svelte';
	import AppRow from './AppRow.svelte';
	import ImageUpload from '$lib/store/ImageUpload.svelte';
    import DlgCommon from './DlgCommon.svelte';
    import ObjectSelectDialog from './Object/ObjectSelectDialog.svelte';
	import { get } from 'svelte/store';

    let app = $derived(getExpressionProxy(appRaw));
    let fadeStyle = $derived(`opacity: ${app.fadeTransitionIsOn ? 1 : 0}; transition: opacity ${app.fadeTransitionTime}s ease-out; background-color: ${hexToRgba(app.fadeTransitionColor)}; pointer-events: ${app.fadeTransitionIsOn ? 'auto' : 'none'}; cursor: ${app.fadeTransitionIsOn ? 'none' : 'auto'};`);
    let width = $state(0);
    let mainDiv = $state<HTMLDivElement>();

    let hasVisiblePointTypes = $derived(app.pointTypes.some(point => checkPointEnable(point)));
    let pointBarIsOn = $derived(hasVisiblePointTypes);
    let pointBar = $derived.by(() => {
        const pointBarNineSliceBg = buildNineSliceBackgroundStyle(app.styling, 'barBg', { scaleBase: `${Math.max(width || 0, 1)}px` });
        let s = `${!pointBarNineSliceBg ? `background-color: ${hexToRgba(app.styling.barBackgroundColor)}; ` : ''}margin:${app.styling.barMargin}px; padding:${app.styling.barPadding}px; bottom: 0;`;
        if (pointBarNineSliceBg) {
            s += ` ${pointBarNineSliceBg}`;
        } else if (app.styling.barBackgroundImage) {
            s += ` background-image: url('${app.styling.barBackgroundImage}');`;
            if (app.styling.isBarBgRepeat) {
                s += ' background-repeat: repeat;';
                if (app.styling.barBgTileSize && app.styling.barBgTileSize > 0) {
                    s += app.styling.barBgTileScale
                        ? ` background-size: calc(${app.styling.barBgTileSize} / 1920 * 100%);`
                        : ` background-size: ${app.styling.barBgTileSize}px;`;
                } else {
                    s += ' background-size: auto;';
                }
                if (app.styling.barBgTileShiftX || app.styling.barBgTileShiftY) {
                    s += ` background-position: ${app.styling.barBgTileShiftX ?? 0}px ${app.styling.barBgTileShiftY ?? 0}px;`;
                }
            } else if (app.styling.isBarBgFitIn) {
                s += ' background-repeat: no-repeat; background-size: contain; background-position: center;';
            } else {
                s += ' background-size: cover;';
            }
        }
        return s;
    });
    let pointBarText = $derived(`color: ${hexToRgba(app.styling.barTextColor)}; margin: ${app.styling.barTextMargin}px; padding: ${app.styling.barTextPadding}px; font-family: '${app.styling.barTextFont}'; font-size: ${app.styling.barTextSize}px;`);
    let background = $derived.by(() => {
        let styles: string[] = [];

        const nineSliceBg = buildNineSliceBackgroundStyle(app.styling, 'bg', { scaleBase: `${Math.max(width || 0, 1)}px` });
        if (nineSliceBg) {
            styles.push(nineSliceBg);
        } else {
            if (app.styling.backgroundImage) {
                styles.push(`background-image: url('${app.styling.backgroundImage}');`);
            }
            styles.push(`background-color: ${hexToRgba(app.styling.backgroundColor)};`);
            if (app.styling.isBackgroundRepeat) {
                styles.push(`background-repeat: repeat;`);
                if (app.styling.bgTileSize && app.styling.bgTileSize > 0) {
                    if (app.styling.bgTileScale) {
                        styles.push(`background-size: calc(${app.styling.bgTileSize} / 1920 * 100%);`);
                    } else {
                        styles.push(`background-size: ${app.styling.bgTileSize}px;`);
                    }
                }
                if (app.styling.bgTileShiftX || app.styling.bgTileShiftY) {
                    styles.push(`background-position: ${app.styling.bgTileShiftX ?? 0}px ${app.styling.bgTileShiftY ?? 0}px;`);
                }
            } else if (app.styling.isBackgroundFitIn) {
                styles.push(`background-size: 100% 100%;`);
            } else {
                styles.push(`background-size: cover;`);
            }
        }
        if (pointBarIsOn) {
            styles.push(`padding-bottom: 56px;`);
        }

        if(app.useVW) {
            styles.push(`font-size: 0.835vw;`);
        }
        
        return styles.join(' '); 
    });
    let mainStyle = $derived.by(() => {
        let styles: string[] = [];

        if (app.styling.bgNineSliceIsOn) {
            // Allow the root background to extend with content height when 9-slice is used.
            styles.push(`height: auto; min-height: 100%;`);
        }

        if (app.showMusicPlayer) {
            styles.push(`padding-top: 32px;`);
        }

        return styles.join(' ');
    });
    let bgmTime = $derived.by(() => {
        return `${calTime(bgmVariables.curBgmTime)} | ${calTime(bgmVariables.curBgmLength)}`;
    });
    let curBgmTime = $state(0);
    let curVolume = $state(100);
    let isChangingVol = $state(false);

    $effect(() => {
        if (!bgmVariables.isSeeking) {
            curBgmTime = bgmVariables.curBgmTime;
        }
    });

    $effect(() => {
        if (!isChangingVol) {
            curVolume = app.curVolume;
        }
    });

    function calTime(num: number) {
        const h = Math.floor(num / 3600);
        const m = Math.floor((num % 3600) / 60);
        const s = Math.floor(num % 60);
        const rm = String(m).padStart(2, '0');
        const rs = String(s).padStart(2, '0');

        return h > 0 ? `${h}:${rm}:${rs}` : `${rm}:${rs}`;
    }

    function handlePlayButton() {
        const player = get(musicPlayer);
        if (player) {
            if (bgmVariables.bgmIsPlaying) {
                player.pause();
                bgmVariables.bgmIsPlaying = false;

                if (bgmVariables.bgmPlayInterval !== 0) {
                    clearInterval(bgmVariables.bgmPlayInterval);
                    bgmVariables.bgmPlayInterval = 0;
                }
            } else {
                let bgmTime = 0;
                let checkTime = 0;

                if (bgmVariables.bgmPlayInterval !== 0) {
                    clearInterval(bgmVariables.bgmPlayInterval);
                    bgmVariables.bgmPlayInterval = 0;
                }

                player.play();
                bgmVariables.bgmIsPlaying = true;
                bgmVariables.bgmPlayInterval = window.setInterval(() => {
                    if (!bgmVariables.isSeeking && player.isPlaying()) {
                        const curTime = Math.floor(player.getCurrentTime());

                        if (curTime !== bgmVariables.curBgmTime) {
                            if (bgmTime !== curTime) {
                                bgmVariables.curBgmTime = curTime
                            } else {
                                checkTime++;
                                if (checkTime > bgmVariables.curBgmLength) checkTime = 1;
                                bgmVariables.curBgmTime = checkTime;
                            }
                        } else {
                            bgmTime = curTime;
                            checkTime = curTime + 1;
                            bgmVariables.curBgmTime = checkTime;
                        }
                    }
                }, 1000);
            }
        }
    }

    function handleStopButton() {
        const player = get(musicPlayer);

        if (player && bgmVariables.bgmIsPlaying) {
            player.stop();
            bgmVariables.bgmIsPlaying = false;
            bgmVariables.curBgmTime = 0;
            
            if (bgmVariables.bgmPlayInterval !== 0) {
                clearInterval(bgmVariables.bgmPlayInterval);
                bgmVariables.bgmPlayInterval = 0;
            }
        }
    }

    function handleMuteButton() {
        const player = get(musicPlayer);

        app.isMute = !app.isMute;
        if (player) {
            if (app.isMute) {
                player.mute();
            } else {
                player.unMute();
            }
        }
    }

    function handlePlaybarDown() {
        const player = get(musicPlayer);
        
        if (player && bgmVariables.bgmIsPlaying) {
            bgmVariables.isSeeking = true;
        }
    }

    function handlePlaybarUp() {
        if (bgmVariables.bgmIsPlaying) {
            const player = get(musicPlayer);

            if (player && player.seekTo?.(curBgmTime)) {
                bgmVariables.curBgmTime = curBgmTime;
            }
            bgmVariables.isSeeking = false;
        }
        (document.activeElement as HTMLElement)?.blur();
    }

    function handleVolumebarDown() {
        isChangingVol = true;
    }

    function handleVolumebarUp() {
        const player = get(musicPlayer);

        app.curVolume = curVolume;
        if (player) {
            player.setVolume(curVolume);
        }
        isChangingVol = false;
        (document.activeElement as HTMLElement)?.blur();
    }

    // Playlist integration for uploaded music tracks
    let playlistIndex = $state(0);
    let playlistAudio: HTMLAudioElement | null = null;

    function getPlaylistTracks() {
        return app.musicSettings?.tracks ?? [];
    }

    function startPlaylist() {
        const tracks = getPlaylistTracks();
        if (tracks.length === 0) return;

        const mode = app.musicSettings?.playbackMode ?? 'loop-all';
        if (mode === 'shuffle') {
            playlistIndex = Math.floor(Math.random() * tracks.length);
        } else {
            playlistIndex = 0;
        }
        loadPlaylistTrack(playlistIndex);
    }

    function loadPlaylistTrack(index: number) {
        const tracks = getPlaylistTracks();
        if (index < 0 || index >= tracks.length) return;

        const track = tracks[index];
        if (!track.data) return;

        if (playlistAudio) {
            playlistAudio.pause();
            playlistAudio.removeEventListener('ended', onPlaylistTrackEnded);
        }

        playlistAudio = new Audio(track.data);
        playlistAudio.volume = Math.max(0, Math.min(1, (track.volume ?? 100) / 100 * (app.curVolume / 100)));
        playlistAudio.playbackRate = track.pitch ?? 1.0;
        playlistAudio.addEventListener('ended', onPlaylistTrackEnded);

        const wrapped = wrapAudioPlayer(playlistAudio);
        musicPlayer.set(wrapped);

        app.showMusicPlayer = true;
        bgmVariables.bgmTitle = track.name;

        playlistAudio.play().then(() => {
            bgmVariables.bgmIsPlaying = true;
            if (bgmVariables.bgmPlayInterval !== 0) {
                clearInterval(bgmVariables.bgmPlayInterval);
            }
            bgmVariables.bgmPlayInterval = window.setInterval(() => {
                if (!bgmVariables.isSeeking && playlistAudio && !playlistAudio.paused) {
                    bgmVariables.curBgmTime = Math.floor(playlistAudio.currentTime);
                }
            }, 1000);
        }).catch(e => console.warn('Playlist playback failed:', e));
    }

    function onPlaylistTrackEnded() {
        const tracks = getPlaylistTracks();
        const mode = app.musicSettings?.playbackMode ?? 'loop-all';

        if (mode === 'loop-one') {
            loadPlaylistTrack(playlistIndex);
        } else if (mode === 'shuffle') {
            playlistIndex = Math.floor(Math.random() * tracks.length);
            loadPlaylistTrack(playlistIndex);
        } else if (mode === 'loop-all') {
            playlistIndex = (playlistIndex + 1) % tracks.length;
            loadPlaylistTrack(playlistIndex);
        } else {
            // ordered - stop at end
            if (playlistIndex + 1 < tracks.length) {
                playlistIndex++;
                loadPlaylistTrack(playlistIndex);
            } else {
                bgmVariables.bgmIsPlaying = false;
                if (bgmVariables.bgmPlayInterval !== 0) {
                    clearInterval(bgmVariables.bgmPlayInterval);
                    bgmVariables.bgmPlayInterval = 0;
                }
            }
        }
    }

    // Auto-play on mount if configured
    $effect(() => {
        if (app.musicSettings?.autoPlay && getPlaylistTracks().length > 0 && !bgmVariables.isBgmInit) {
            bgmVariables.isBgmInit = true;
            startPlaylist();
        }
    });

</script>
