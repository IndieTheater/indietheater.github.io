<script lang="ts">
	function handleSubmit() {
		window.open('https://buttondown.email/yourusername', 'popupwindow');
	}
</script>

<form
	action="https://buttondown.email/api/emails/embed-subscribe/yourusername"
	method="post"
	target="popupwindow"
	onsubmit={handleSubmit}
	class="flex space-x-2"
>
	<input type="email" name="email" placeholder="Your email" required class="flex-grow border p-2" />
	<button type="submit" class="bg-blue-600 px-4 text-white">Subscribe</button>
</form>
