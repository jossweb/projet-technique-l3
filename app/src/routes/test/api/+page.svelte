<script lang="ts">
    import { api } from '#lib/api';

    let result = $state<string | null>(null);
    let loading = $state(false);

    $effect(() => {
        loading = true;
        api<{ result: string }>('/api/test').then((res) => {
            result = res?.result ?? 'error';
            loading = false;
        });
    });
</script>

<svelte:head>
    <title>Test API</title>
</svelte:head>

<section class="w-full h-screen bg-white justify-center flex flex-col px-60 gap-10">
    <h1 class="text-6xl font-medium text-fg-title">Test du backend</h1>
    {#if loading}
        <p>Chargement ...</p>
    {:else}
        {#if result == "ok"}
            <div class="text-fg-title font-medium text-xl">
                Connexion au backend avec succès !
            </div>
        {:else}
            <div class="text-red-500 font-medium text-xl">
                Impossible de se connecter au backend ...
            </div>
        {/if}
    {/if}
</section>