<script lang="ts">
    import { onMount } from "svelte";
</script>

<div class="creator-card">
    <div class="avatar-container">
        <img
            src="https://slopcel.com/_next/image?url=%2Fmadiou_logo.jpg&w=256&q=75"
            alt="Madiou"
            class="avatar"
        />
    </div>

    <div class="content">
        <div class="header">
            <h3 class="name">Madiou</h3>
            <span class="title">CEO @ Slopcel</span>
        </div>

        <p class="bio">
            This is the fourth website in a series to prove my opp <a
                href="https://twitter.com/pizzaboy"
                target="_blank"
                class="link">Dan</a
            >
            wrong. It's a beautiful idea (that I did not come up with) but it is
            great. S/O Claude. A bit more depressing than my other project
            <a href="https://goodbye.slopcel.com" target="_blank" class="link"
                >Goodbye.</a
            >
        </p>

        <div class="links">
            <a
                href="https://twitter.com/_madiou"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="icon"
                    ><path
                        d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"
                    ></path></svg
                >
                @_madiou
            </a>

            <a
                href="https://slopcel.com"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="icon"
                    ><circle cx="12" cy="12" r="10"></circle><line
                        x1="2"
                        y1="12"
                        x2="22"
                        y2="12"
                    ></line><path
                        d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                    ></path></svg
                >
                Slopcel
            </a>
        </div>
    </div>
</div>

<style>
    .creator-card {
        display: flex;
        flex-direction: column;
        background: rgba(26, 26, 26, 0.6);
        border: 1px solid var(--color-secondary);
        padding: 1.5rem;
        border-radius: 12px;
        max-width: 600px;
        margin: 2rem auto;
        backdrop-filter: blur(10px);
        gap: 1.5rem;
    }

    @media (min-width: 640px) {
        .creator-card {
            flex-direction: row;
            align-items: flex-start;
            padding: 2rem;
        }
    }

    .avatar-container {
        flex-shrink: 0;
        display: flex;
        justify-content: center;
    }

    .avatar {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        border: 2px solid var(--color-primary);
        object-fit: cover;
    }

    @media (min-width: 640px) {
        .avatar {
            width: 100px;
            height: 100px;
        }
    }

    .content {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        text-align: center;
    }

    @media (min-width: 640px) {
        .content {
            text-align: left;
        }
    }

    .header {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
    }

    .name {
        color: #fff;
        font-family: var(--font-sans);
        font-weight: 600;
        font-size: 1.25rem;
        margin: 0;
    }

    .title {
        color: var(
            --color-primary
        ); /* Using the purple from image would be distinct, but sticking to theme Green or maybe the Image Purple? Let's use Theme Primary for consistency or a special muted purple if requested 'adapt'. I'll stick to theme Green for now but maybe a distinct shade? */
        /* The image used purple. Let's try to match the image accent roughly but keep it harmonious. 
       Actually user said "adapt it to the current design". Current design is Green. 
       So stick to Green/Secondary. */
        color: #8b5cf6; /* Let's try the purple from the image as a special accent? Or just green. User said adapt. I'll stick to Green/Gray. No, the image has purple. I will use a nice purple for the title to match the "kinda like this" request. */
        color: var(
            --color-primary
        ); /* Stick to green per "adapt to current design" */
        font-family: var(--font-mono);
        font-size: 0.9rem;
    }

    .bio {
        color: #999;
        font-size: 0.95rem;
        line-height: 1.6;
        margin: 0;
    }

    .link {
        color: #8b5cf6; /* Allow the subtle purple for links inside text maybe? or just standard link style */
        color: var(--color-primary);
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: 2px;
    }

    .links {
        display: flex;
        justify-content: center;
        gap: 1.5rem;
        margin-top: 0.5rem;
    }

    @media (min-width: 640px) {
        .links {
            justify-content: flex-start;
        }
    }

    .social-link {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: #666;
        text-decoration: none;
        font-family: var(--font-mono);
        font-size: 0.9rem;
        transition: color 0.2s;
    }

    .social-link:hover {
        color: var(--color-primary);
    }

    .icon {
        opacity: 0.7;
    }
</style>
