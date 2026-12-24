# Changelog

## [0.4.0](https://github.com/Storyrr/storyrr/compare/v0.3.1...v0.4.0) (2026-12-24)


### 🚀 Features

* **media:** show an author's books and audiobooks on one page ([461914a](https://github.com/Storyrr/storyrr/commit/461914a37c8ad94e0a9a5db91fdf73876fba545a))
* **media:** show unannounced volumes and whether a series is ongoing ([7567c4c](https://github.com/Storyrr/storyrr/commit/7567c4c332bf6bcb309f8786f6e0ed129dbfd5d2))
* **search:** open a command palette with Ctrl+K and focus search with / ([0cd5336](https://github.com/Storyrr/storyrr/commit/0cd53369e8cfc70c210d089b7fd05d86246d09cd))
* **settings:** reorder Discover rows by drag and drop ([67d1968](https://github.com/Storyrr/storyrr/commit/67d1968631da07798a74261defa14b18c805dccb))
* **ui:** polish browsing on phones, with a mouse and on slow networks ([1dada2a](https://github.com/Storyrr/storyrr/commit/1dada2a60e668d2da53bb0fa5d8cfb904259e793))
* **ui:** switch the icons to Hugeicons ([6d469cf](https://github.com/Storyrr/storyrr/commit/6d469cfdecaced35c3e82283e2ca9e5d664cfa9a))


### 🐛 Bug Fixes

* **ui:** keep tabs on one line and scrollable with a mouse ([f435d4d](https://github.com/Storyrr/storyrr/commit/f435d4d597f91c25d9115b4348ffb66f7a9834c2))

## [0.3.1](https://github.com/Storyrr/storyrr/compare/v0.3.0...v0.3.1) (2026-12-16)


### 🐛 Bug Fixes

* **chaptarr:** never send, match or remove another book than the one requested ([12327cc](https://github.com/Storyrr/storyrr/commit/12327cc5398e6eda1c64fd7bba454e3fe98e05b8)), refs [#18](https://github.com/Storyrr/storyrr/issues/18)
* **requests:** explain a request Chaptarr keeps putting off, and fail it after a day ([e41494f](https://github.com/Storyrr/storyrr/commit/e41494f0b0ef51ea1107b37377793140c0dab7d2)), refs [#17](https://github.com/Storyrr/storyrr/issues/17)
* **requests:** send a book Hardcover merged into another under the entry it kept ([32fea94](https://github.com/Storyrr/storyrr/commit/32fea94a04d1a08872d818ab4dcf4c2af450c358)), refs [#17](https://github.com/Storyrr/storyrr/issues/17)

## [0.3.0](https://github.com/Storyrr/storyrr/compare/v0.2.0...v0.3.0) (2026-11-27)


### 🚀 Features

* **chaptarr:** know the books Chaptarr holds by their ID ([cde5b48](https://github.com/Storyrr/storyrr/commit/cde5b48ad0a1eca24ba209b3ea23429d9590d5be))
* **media:** gather a title's actions in one row, like Seerr ([ad05588](https://github.com/Storyrr/storyrr/commit/ad055884f01ab500c06bc671410ca50c8f6ced18))
* **media:** lay a title's page out like Seerr's ([fe16516](https://github.com/Storyrr/storyrr/commit/fe165168269b22ba3e3b77c53c232bff4fe24730))
* **media:** open a book's own page in Kavita and Komga ([9f1d0bb](https://github.com/Storyrr/storyrr/commit/9f1d0bb7a5d2a263c3cff625343b6e8f06bea283))
* **media:** open an available title in the media server that holds it ([e5b93d6](https://github.com/Storyrr/storyrr/commit/e5b93d6690e402df684756c9040ff9b3d8e4a3bd))
* **requests:** free a title again once its delivered book is deleted ([603f9cc](https://github.com/Storyrr/storyrr/commit/603f9cc2e4528cae4661a5e47c1c9fc315a038fc))


### 🐛 Bug Fixes

* **auth:** go back to sign-in when the session has ended ([0b71f27](https://github.com/Storyrr/storyrr/commit/0b71f271c36461381cc37540c7b9fa28782d5e9a))
* **auth:** keep the sign-in methods readable when every media server is offered ([23e86bd](https://github.com/Storyrr/storyrr/commit/23e86bd5815793b8224cbcbb6cd679bd71bfb609))
* **media:** don't offer to block a title the library already holds ([fd5c844](https://github.com/Storyrr/storyrr/commit/fd5c844b00ec407fe8049b2635fcd20c0618bf2d))
* **media:** don't take a series' name for one of its books ([a87b57f](https://github.com/Storyrr/storyrr/commit/a87b57f6616e7fe730c123fc1c102766aadab9d4))
* **media:** recognize a book a library holds under a translated title ([0af9935](https://github.com/Storyrr/storyrr/commit/0af9935cfade3f5f5be51e00040050408f59da7e))
* **media:** show a block on a title the library already holds ([f3a5d97](https://github.com/Storyrr/storyrr/commit/f3a5d97ffb9a58ea20e673cd92d7cfebe9b3d45a))
* **settings:** copy the webhook URL and the logs on pages served over http ([62ef07e](https://github.com/Storyrr/storyrr/commit/62ef07e99e6481da1bc08ac2190d79bb3893e26c))
* **settings:** link About's documentation to the website ([39c765d](https://github.com/Storyrr/storyrr/commit/39c765dc63e83477c18869242178bb5d8c7b9a78))
* **ui:** keep a side panel's title clear of its close button ([23bb978](https://github.com/Storyrr/storyrr/commit/23bb97820fb90799e78255754476732932c08e56))

## [0.2.0](https://github.com/Storyrr/storyrr/compare/v0.1.0...v0.2.0) (2026-11-26)


### 🚀 Features

* **issues:** resolve or reopen an issue from the list ([d2c2136](https://github.com/Storyrr/storyrr/commit/d2c213617015d6a66ae8912078cd3540f2145858))
* **requests:** show requests one per line, like Seerr ([567ac98](https://github.com/Storyrr/storyrr/commit/567ac98003ab2ac49c0116d90de43d6d9548010c))
* **search:** show both formats at a glance, with a tab for each ([62481aa](https://github.com/Storyrr/storyrr/commit/62481aae283c7d88cc7468373dc4e5d68b9ca27d))
* **settings:** show each release's changelog in Settings → About ([8accd12](https://github.com/Storyrr/storyrr/commit/8accd1263e7651da5216d9642301df7a2a2cc0a4))


### 🐛 Bug Fixes

* **auth:** keep the attempt limiters out of the browser's code ([1cc9763](https://github.com/Storyrr/storyrr/commit/1cc976369a6c184f48927a7df2d1fb6665c41562))
* **requests:** open one's own requests from the account menu ([988ddcc](https://github.com/Storyrr/storyrr/commit/988ddccd9f9a33965ae4422bd39318558b768a0c))

## 0.1.0 (2026-11-26)


### ⚠ BREAKING CHANGES

* the container listens on 6066. Update the port mapping (`6066:6066`, or `3000:6066` to keep the published port), health checks and reverse proxy targets, or set PORT=3000 to keep the old port.
* **discover:** saved search rows are dropped from Discover; recreate them in Settings → General → Discover as filtered rows.
* the Podcasts search tab, podcast requests and the podcast settings (default library and folder, approval policy) are gone. Existing podcast requests, if any, are no longer handled.

### Features

* add a health endpoint ([a5b1e98](https://github.com/Storyrr/storyrr/commit/a5b1e988779d395d2e1719792deb7252b497ccd4))
* **audiobookshelf:** add the Audiobookshelf client ([ebdb200](https://github.com/Storyrr/storyrr/commit/ebdb2002a8b487a19ada90e5e8d854c4b3e40cfc))
* **audiobookshelf:** index podcast libraries and create podcasts ([9636856](https://github.com/Storyrr/storyrr/commit/963685671af643da6be2c1441c5f942719761576))
* **auth:** add a show password button to password fields ([7702add](https://github.com/Storyrr/storyrr/commit/7702add2734c2cc47ebd169de7e936d75750c896))
* **auth:** add the first-run setup wizard and sign-in page ([f47f9cf](https://github.com/Storyrr/storyrr/commit/f47f9cf98f02274f0d3237b9876c7e93090f3853))
* **auth:** let users reset a forgotten password by email ([41cf1cb](https://github.com/Storyrr/storyrr/commit/41cf1cb86cbf909282bea2712e8f9d77f1119b49))
* **auth:** persist accounts in SQLite and make sign-up invite-only ([4fba967](https://github.com/Storyrr/storyrr/commit/4fba967ddf953d57fe4255baec66773cb7941d6a))
* **auth:** sign in with Audiobookshelf or Kavita, and import their users ([39a1327](https://github.com/Storyrr/storyrr/commit/39a1327beb2cf96258108793ef7236b737820253))
* **auth:** work at every address Storyrr is reached at, like Seerr ([92804f8](https://github.com/Storyrr/storyrr/commit/92804f8a2eddaa4a9e059a8ac5c30098a9598958))
* **chaptarr:** add the Chaptarr client and book handoff ([c3f9d27](https://github.com/Storyrr/storyrr/commit/c3f9d27d28b1fc71eb47022f0ac1b0f7c6db5e81))
* **chaptarr:** mark requests available from Chaptarr's webhook ([2fb9a8d](https://github.com/Storyrr/storyrr/commit/2fb9a8dc4be9a0b3eabc63890cf96a01c4ec7bff))
* **db:** apply migrations automatically at startup ([a5bdf6d](https://github.com/Storyrr/storyrr/commit/a5bdf6d077006c42f36a0f2288fe35ec446dea5b))
* **discover:** add Discover rows like Seerr ([52416bd](https://github.com/Storyrr/storyrr/commit/52416bdbf1ff66995f302d0b83a6c90c3f6a03c0))
* **discover:** add genre rows and an upcoming books row ([f7f9165](https://github.com/Storyrr/storyrr/commit/f7f91650fdc04266ce9d7318d057017152bd23b0))
* **discover:** build custom Discover rows from the Books filters ([c64da9d](https://github.com/Storyrr/storyrr/commit/c64da9d85a8cea642060100d9258528862e5e37f))
* **discover:** group the default rows by format ([23d5e57](https://github.com/Storyrr/storyrr/commit/23d5e57f76b321d66d1504a1115f8206a7ff41e1))
* **discover:** let admins customize Discover, and browse trending lists ([d044076](https://github.com/Storyrr/storyrr/commit/d044076aa350c958c2ac7ee9f35ff6d76846613f))
* **discover:** turn the Books and Audiobooks pages into a sortable, filterable catalog ([77c36a2](https://github.com/Storyrr/storyrr/commit/77c36a2b635eda25508703238a2479c51c0ab9d0))
* **i18n:** add German and Spanish ([eae4e11](https://github.com/Storyrr/storyrr/commit/eae4e1180f1e90a34be8594d5bd860393d231525))
* **i18n:** add Paraglide with an English message catalog ([37ef57c](https://github.com/Storyrr/storyrr/commit/37ef57c2ed6b0c3cb1d5e4374d3d36ada855e05e))
* **i18n:** translate Hardcover's most used genres and moods ([d28d8df](https://github.com/Storyrr/storyrr/commit/d28d8dfe4a2d8d30eb0f3351d9b1a5a30f278549))
* **i18n:** translate Storyrr into French ([b8ceb80](https://github.com/Storyrr/storyrr/commit/b8ceb80af0f2b2cfbef2705c3a98cd983dd10aca))
* **issues:** let users report problems on titles ([3270808](https://github.com/Storyrr/storyrr/commit/32708087aae3d86fcca3cf4829cf7f6390bf1b33))
* **jellyfin:** use Jellyfin for audiobook and eBook availability, sign-in and user import ([41c1719](https://github.com/Storyrr/storyrr/commit/41c1719835ba8ef945af5409d3b15056aa4a1f63))
* **kavita:** index what Kavita already holds ([5dc97f6](https://github.com/Storyrr/storyrr/commit/5dc97f6694cdc3882bc2286802b9aace4bd57ebd))
* **komga:** use Komga for eBook availability, sign-in and user import ([8cbe04f](https://github.com/Storyrr/storyrr/commit/8cbe04f9b708cd9a282b6f78f9c5c0d0d8e05873))
* **media:** add series and author pages, and request a whole series ([90a428e](https://github.com/Storyrr/storyrr/commit/90a428ee5d7f30d617b06a8009b4df89dfb5d58d))
* **media:** link to Hardcover to add an edition in an accepted language ([40a777f](https://github.com/Storyrr/storyrr/commit/40a777fc99e0f702cfa03a687aae28ed5188b862))
* **media:** list a series' box sets apart from its volumes ([2590932](https://github.com/Storyrr/storyrr/commit/2590932eb25e3b02644d0b09e88dd7fa8b91fb66))
* **media:** offer adding an edition from a series' volumes too ([e31af2a](https://github.com/Storyrr/storyrr/commit/e31af2a57f0568efb0856801279cdbbaa47c8dac))
* **media:** show a series' other language versions as a card ([93ff210](https://github.com/Storyrr/storyrr/commit/93ff21029cb50dc3c3a1be4fb4b58d88bf0dbd78))
* **media:** show a series' tags and line up its details panel ([5f65f8f](https://github.com/Storyrr/storyrr/commit/5f65f8fc4cf03536b0bf1cf23c83b60d4ca1fb46))
* **media:** show genres and keywords on title pages, like Seerr's keywords ([1154a52](https://github.com/Storyrr/storyrr/commit/1154a52dbd07254801c85e4ad4ff6a49e949382e))
* **media:** show readers' ratings on title and series pages ([c4346c0](https://github.com/Storyrr/storyrr/commit/c4346c0e9c14439ca47f9099b9bda80a9e9d42a8))
* **media:** show the author's other works on a series page ([76831e8](https://github.com/Storyrr/storyrr/commit/76831e8d90b125dc846ddc0087bafd7f7afdc4f4))
* **metadata:** add the Audible catalog client ([db89193](https://github.com/Storyrr/storyrr/commit/db8919371beab4b562386b868c7776d3d632cce7))
* **metadata:** add the Hardcover client for eBook search ([d17cb33](https://github.com/Storyrr/storyrr/commit/d17cb33e19c1cf3adc73d8c6b734a24ce1a6ba52))
* **metadata:** add the iTunes client for podcast search ([7c77dde](https://github.com/Storyrr/storyrr/commit/7c77ddee80eb372fbb13199d69b2ab4d85d2c42c))
* **metadata:** show Audible genres in the reader's language when the store offers it ([193dcd7](https://github.com/Storyrr/storyrr/commit/193dcd737c9474982cd2b65aa406d7c31ccdae1d))
* **notifications:** notify about requests and issues through nine channels ([62c44d7](https://github.com/Storyrr/storyrr/commit/62c44d7a75cd600d7831e902771a406340bd5df1))
* **notifications:** set up personal notifications per channel, like Seerr ([518cd88](https://github.com/Storyrr/storyrr/commit/518cd88078d6b875bff7c3119af6fef1034cc738))
* **notifications:** start new channels with no event checked ([67d9ce1](https://github.com/Storyrr/storyrr/commit/67d9ce13f0e1e8d499959024db58dcccdc105578))
* **podcasts:** search and request podcasts into Audiobookshelf ([451486a](https://github.com/Storyrr/storyrr/commit/451486a8b5700db0f42fdaa507d428d16a42a95a))
* remove podcasts ([e826dcb](https://github.com/Storyrr/storyrr/commit/e826dcb2bfeda5e0af5cb379266aa51f8539e53b))
* **requests:** add a Manage panel on titles ([e04a497](https://github.com/Storyrr/storyrr/commit/e04a497cb01978b418ec46ca5f7e91e63db4bc12))
* **requests:** add search, request and approval server functions ([64419b9](https://github.com/Storyrr/storyrr/commit/64419b9345ccfc92824838c77a1f864d4995e25a))
* **requests:** add the request model and its state machine ([b3bba1a](https://github.com/Storyrr/storyrr/commit/b3bba1a798463abd31ea33de580fd20cbf54fa10))
* **requests:** always show the advanced request options ([abbeea4](https://github.com/Storyrr/storyrr/commit/abbeea407410f16bde87f60c243ef12d8bc94032))
* **requests:** let admins block titles from being requested ([53b1546](https://github.com/Storyrr/storyrr/commit/53b1546d25371744c0f8f126e8344f111f00543f))
* **requests:** let admins delete requests and remove books from Chaptarr ([ca5c88a](https://github.com/Storyrr/storyrr/commit/ca5c88a596e4f7c2f2c6d4f7c2d9901e5bbb85d5))
* **requests:** let everyone see all requests by default ([3c5ef75](https://github.com/Storyrr/storyrr/commit/3c5ef755fc28c3eef16f71f331ddf34fa670ce2a))
* **requests:** remove the Cancel button, like Seerr ([1704e74](https://github.com/Storyrr/storyrr/commit/1704e74c669004e4b767d64e4c02782956c5ac2f))
* **requests:** request a series' volumes from its search card, Seerr-style ([c9cdf71](https://github.com/Storyrr/storyrr/commit/c9cdf71118ee9e184f6a14dd6a189148a426e7be))
* **requests:** show "Downloading" only while Chaptarr downloads ([20b106e](https://github.com/Storyrr/storyrr/commit/20b106e6fbcf84b21c91a81716f0b483b643d22f))
* **requests:** show a download's progress as a bar on the Requests page ([0d14a48](https://github.com/Storyrr/storyrr/commit/0d14a48ff1a6ba5796b3039697d477a1618b4dcf))
* **requests:** show download progress on Discover and the title's page too ([0d501f6](https://github.com/Storyrr/storyrr/commit/0d501f67ebbf0eca4d5f8dc5d6ec505a3cdd4102))
* **requests:** show requests as a grid of cards ([e0dda63](https://github.com/Storyrr/storyrr/commit/e0dda63ab5646601d0222d1f516fe7fd87e2514d))
* **requests:** show the default root folder and quality profile in the pickers ([a573fc9](https://github.com/Storyrr/storyrr/commit/a573fc9171a75f0803f24882e713214809b5b1bb))
* **requests:** sort and filter requests, show pending ones in the sidebar ([8e1ecc5](https://github.com/Storyrr/storyrr/commit/8e1ecc518dfb96fbcc5605710390c5ae83e28103))
* **requests:** submit approved audiobooks and track their availability ([a141022](https://github.com/Storyrr/storyrr/commit/a14102274e15ee217da2cf835c54d98dc9278e48))
* **search:** find book series and their versions in an accepted language ([14d0413](https://github.com/Storyrr/storyrr/commit/14d04132b23af4b252485fbd89ed40aabccc45c4))
* **search:** mark partly available series like Seerr ([a50719b](https://github.com/Storyrr/storyrr/commit/a50719b9314ffbec04bc328719a008cd2063b4a6))
* **search:** match books to the languages Chaptarr accepts ([606fa03](https://github.com/Storyrr/storyrr/commit/606fa03ebc310855c79843ec87c99e7895a17249))
* **search:** search and request eBooks, manga and comics ([80784d4](https://github.com/Storyrr/storyrr/commit/80784d497fd7a861d8d0ab15c92d01d0e850fa0c))
* **search:** search, view and request audiobooks, and manage requests ([a4679dc](https://github.com/Storyrr/storyrr/commit/a4679dc6b9c9e6d1f36923ba1b49397c53e64116))
* **search:** show a series as one card opening a Seerr-like series page ([7d1e22b](https://github.com/Storyrr/storyrr/commit/7d1e22b0366fcb1f5ed2ebe8dfad940fd8a62cec))
* **settings:** add a Jobs & logs tab ([000e91f](https://github.com/Storyrr/storyrr/commit/000e91f5beadad0a37dbdc03d374dd5c0ad60c33))
* **settings:** add a Network tab with an outbound proxy and a cover cache ([a01a01e](https://github.com/Storyrr/storyrr/commit/a01a01ead5d5d12f2a2294baeee7749a62f52c3e))
* **settings:** add an encrypted settings store ([ec93d61](https://github.com/Storyrr/storyrr/commit/ec93d616304959a47e7b0a97f0fdab4074d23a0e))
* **settings:** add Metadata and About tabs ([9c7bc81](https://github.com/Storyrr/storyrr/commit/9c7bc813eec0fa2ec2bb3f8a4aaa7255c6942126))
* **settings:** connect Chaptarr and Audiobookshelf from the UI ([f7131f7](https://github.com/Storyrr/storyrr/commit/f7131f7f838cd94b8953e22d5a2bb97f92a39614))
* **settings:** explain what a Discover search row is ([276d2a2](https://github.com/Storyrr/storyrr/commit/276d2a25eacb2d6dcc7da6e80a063c70c693e609))
* **settings:** link to Hardcover's token page from the Hardcover field ([277923d](https://github.com/Storyrr/storyrr/commit/277923d490b80ffa53b7dd29ea9ed80527697193))
* **settings:** reveal a saved API key with the eye button ([606dc99](https://github.com/Storyrr/storyrr/commit/606dc99f05bc4f77b0aca3e55cd56a5877f070b6))
* **settings:** save both formats' Chaptarr defaults with one button ([981a1d5](https://github.com/Storyrr/storyrr/commit/981a1d58f3dada363db669ebb61bc885f231bcf6))
* **settings:** show Chaptarr's logo on its server card ([11afe68](https://github.com/Storyrr/storyrr/commit/11afe68c377b8fb5a2edf994d3e9b8b694a33713))
* **settings:** show or hide the API key being typed ([1cceb3d](https://github.com/Storyrr/storyrr/commit/1cceb3d19b194adfb4427eedf158cc2b0bb9d92f))
* **settings:** split settings into Seerr-like tabs, with request limits ([ca4128d](https://github.com/Storyrr/storyrr/commit/ca4128d131fc4f979bf123e92fcae902e076289d))
* store the database in database/ by default ([b18bf2b](https://github.com/Storyrr/storyrr/commit/b18bf2b0ea67663ffc251c6c6d4dab86ff442b72))
* **ui:** add link previews and keep instances out of search engines ([aba6bd7](https://github.com/Storyrr/storyrr/commit/aba6bd78944f3eeeb4b6f662f7da3e3039f37fc0))
* **ui:** add the Storyrr logo, favicon and app icons ([ad34ced](https://github.com/Storyrr/storyrr/commit/ad34ced801d5d9101b2fef83d4e9fd1b14dbe909))
* **ui:** adopt a Seerr-like layout with a sidebar ([e65e1ae](https://github.com/Storyrr/storyrr/commit/e65e1ae74f62e0908f79b5a464ceafbe9af46eae))
* **ui:** color the type badges by format, like Seerr ([bb6ca18](https://github.com/Storyrr/storyrr/commit/bb6ca18c192f964265300d56c52f93277dbf1b39))
* **ui:** dress the app in the logo's colors ([e5b6010](https://github.com/Storyrr/storyrr/commit/e5b6010badfe13123b057e76e1eee94b53fca4d4))
* **ui:** keep the mark in color on the favicon and app icons ([71e8c00](https://github.com/Storyrr/storyrr/commit/71e8c0092d06134257a9b76e9dfcadabc3aa598f))
* **ui:** load the next page of See all and genre lists while scrolling ([a0c2d05](https://github.com/Storyrr/storyrr/commit/a0c2d05254cb5c6716a85598ae8c1370dc9b9b3b))
* **ui:** make Storyrr an installable app with push notifications ([450affe](https://github.com/Storyrr/storyrr/commit/450affe78e789d995ecb70965442f9fd4354a82b))
* **ui:** offer a reload after updates and let users set their email ([b9967d8](https://github.com/Storyrr/storyrr/commit/b9967d8df1661627667c6ab87fdba824421fe153))
* **ui:** show a Seerr-like version card in the sidebar ([77407a3](https://github.com/Storyrr/storyrr/commit/77407a3bb6e5d125fea7bdbd7f7c1289cb803c4e))
* **ui:** show Storyrr's mark on titles without a cover ([0e5a1e3](https://github.com/Storyrr/storyrr/commit/0e5a1e308003efb1389aa8c23c38aadb7d12db7e))
* **ui:** show successes as toasts ([d41ffb1](https://github.com/Storyrr/storyrr/commit/d41ffb1bd43070715006319b55d7dcd5ca8a5ab1))
* **ui:** show the logo mark with a two-tone name in the sidebar ([20dfcda](https://github.com/Storyrr/storyrr/commit/20dfcda9ed9a35c0d240481d5a2ba16c5c730626))
* **ui:** show titles as Seerr-like poster cards ([295a9a1](https://github.com/Storyrr/storyrr/commit/295a9a17f815b8b15edf076b6ecb8d772864f5e0))
* **ui:** show translated not-found and error pages ([89925ae](https://github.com/Storyrr/storyrr/commit/89925ae96aa3596c3e84371dadf3ff8cff40c522))
* **ui:** use Space Grotesk for headings and the brand name ([fc9de64](https://github.com/Storyrr/storyrr/commit/fc9de64f09621cf21ed17328f9cf1745c71261c1))
* **users:** add an account menu, profile page and personal settings ([659556e](https://github.com/Storyrr/storyrr/commit/659556e44de6bbaaa404899c22e351bc53be2614))
* **users:** add the Owner role for the account that set up Storyrr ([8c3bcd8](https://github.com/Storyrr/storyrr/commit/8c3bcd86e0b7ad94a2ea1a70987ee178530c8630))
* **users:** keep a deleted user's requests ([8068b2f](https://github.com/Storyrr/storyrr/commit/8068b2fddf0a275496dd676aec7754ca5ace6d10))
* **users:** let admins manage accounts ([0a96798](https://github.com/Storyrr/storyrr/commit/0a96798ac92073503e8e6602dab359229ebaecab))
* **users:** list users in a table and edit them from their settings ([8b85747](https://github.com/Storyrr/storyrr/commit/8b85747adfeaebfb323fdf4de9012d930eb56ca9))
* **users:** replace auto-approve with Seerr-like permissions ([0a1b26f](https://github.com/Storyrr/storyrr/commit/0a1b26f8c96bb6d57a41c2f354e718bd38029371))
* **users:** show the profile like Seerr ([8b2d5d6](https://github.com/Storyrr/storyrr/commit/8b2d5d662350886c17ab30ad94e8cfd35f8d220c))


### Bug Fixes

* **auth:** ask for the current password to change one's own email ([b491e29](https://github.com/Storyrr/storyrr/commit/b491e2991802a3fd009718977a5f6f9ff02e6720))
* **auth:** close better-auth's admin endpoints over HTTP ([7be5317](https://github.com/Storyrr/storyrr/commit/7be5317e561673ff04736879578156cb77b751b9))
* **auth:** count sign-in attempts per real visitor address ([dcd319c](https://github.com/Storyrr/storyrr/commit/dcd319ca4d752e1dc2be433e4fa558b1923744e5))
* **auth:** end an account's sessions when its password is set, and limit link attempts ([92a2744](https://github.com/Storyrr/storyrr/commit/92a27440ba3116cb20536ec1bfa0376899466c14))
* **auth:** never sign in to an existing account by email ([9a91a08](https://github.com/Storyrr/storyrr/commit/9a91a083384711ef09e38218c43085fabfe8e6ff))
* **chaptarr:** allow slow Chaptarr calls and show its health warnings ([057d65e](https://github.com/Storyrr/storyrr/commit/057d65ec66e5a86615f2f3dcc31f79143d413a05))
* **chaptarr:** count a request Chaptarr queued for metadata as submitted ([aafa915](https://github.com/Storyrr/storyrr/commit/aafa9152e39614552e52b3cecdf1ed134aa4998a))
* **chaptarr:** explain why folders and profiles can't be listed ([12daee2](https://github.com/Storyrr/storyrr/commit/12daee22b72a7a2157eebe5490ae9c8fe957e235))
* **chaptarr:** give root folders more time and explain timeouts ([018a81f](https://github.com/Storyrr/storyrr/commit/018a81fce81fb46bd37646d59dcabdd1f2b31059))
* **chaptarr:** ignore webhook imports Storyrr didn't request ([b9acce0](https://github.com/Storyrr/storyrr/commit/b9acce0ffc9c49f863410ba30cd3c6d3c4d72b0b))
* **chaptarr:** request books the way Chaptarr's API intends ([b9e620e](https://github.com/Storyrr/storyrr/commit/b9e620e955d308bb04e6aebdef50718903fc39f9))
* **jobs:** keep working when one stored setting can't be read ([5b08a33](https://github.com/Storyrr/storyrr/commit/5b08a33bca640551fa2e3cd5687c0dad0f110bc3))
* **kavita:** recognize each book of a series as owned ([1542121](https://github.com/Storyrr/storyrr/commit/1542121428d703a9aece35b106effcb40e33da51))
* **komga:** recognize each book of a series as owned ([725cc7a](https://github.com/Storyrr/storyrr/commit/725cc7a17f17e49dc11341ec9d104cf0a6a97e66))
* **media:** center a volume's cover in its row ([2736972](https://github.com/Storyrr/storyrr/commit/2736972189059e398dbd4c02d9e6fda5b84f4a57))
* **media:** keep volume titles readable on narrow screens ([b8a031e](https://github.com/Storyrr/storyrr/commit/b8a031ef4d9def1f5e1b541374709548fa4897b6))
* **media:** shorten a series' language list ([fc5bba7](https://github.com/Storyrr/storyrr/commit/fc5bba7c5c8aef324cc81394007c315141410d31))
* **notifications:** escape Slack's control characters in messages ([c20aeec](https://github.com/Storyrr/storyrr/commit/c20aeec30946203bbf950ff80397c09e0e0c6ca7))
* **notifications:** lowercase the format inside a sentence ([689dad0](https://github.com/Storyrr/storyrr/commit/689dad0a02676e4ee2e2ceeddfe22a084130f10b))
* **notifications:** send Web Push only to the browsers' push services ([8ce8b97](https://github.com/Storyrr/storyrr/commit/8ce8b973d2eb8761bde48df36f7a6fc0bfff917d))
* open the database at startup and stop cleanly ([983fde3](https://github.com/Storyrr/storyrr/commit/983fde323def085aba05e43d7a76ec5737939504))
* **requests:** don't count an audiobook's chapter names as titles in Jellyfin ([992e85f](https://github.com/Storyrr/storyrr/commit/992e85f8f7b31f75a52c1d9720d8af610295c106))
* **requests:** drop Cancel next to Delete request for managers ([dd4a2a9](https://github.com/Storyrr/storyrr/commit/dd4a2a9eff8e649e007314438b58347c716c9b49))
* **requests:** lay out the delete-files option of Remove from Chaptarr ([1a0e3ba](https://github.com/Storyrr/storyrr/commit/1a0e3ba1aaa8fa0537c2c9f9dd5695770c0f0781))
* **requests:** stop showing requests Chaptarr only queued as downloading ([85fcbcc](https://github.com/Storyrr/storyrr/commit/85fcbccea60122323f395859c0814bf24873cf60))
* **requests:** stop wrong and lost statuses around Chaptarr ([9ce6f67](https://github.com/Storyrr/storyrr/commit/9ce6f679e722f79cbc3b59b3c32f99559708847e))
* **settings:** encrypt the network settings ([11fdb66](https://github.com/Storyrr/storyrr/commit/11fdb662c71b1771fbd1e6d31a5fb078167f7758))
* **settings:** forget a media server's titles when it is removed ([5027346](https://github.com/Storyrr/storyrr/commit/50273466fdf4d8696fc25a60c85387f6c749aab7))
* **settings:** harden the cover image cache ([5529149](https://github.com/Storyrr/storyrr/commit/552914900aee6a06c3ca1f71924a7db01fc76964))
* **settings:** show a saved key like a masked one ([19fa3bf](https://github.com/Storyrr/storyrr/commit/19fa3bf09968fd395576e6118d80b8f6e7d2a7ea))
* **settings:** show that an API key is saved ([29ee5dc](https://github.com/Storyrr/storyrr/commit/29ee5dc7fdb3144c1c6f5c9e6c107cbc0bb10a3b))
* **ui:** fix tab navigation on narrow screens ([83ff63c](https://github.com/Storyrr/storyrr/commit/83ff63cf133333a800c5f9d68e7f055010f7f320))
* **ui:** keep poster cards' rounded corners while they scale on hover ([2f0209a](https://github.com/Storyrr/storyrr/commit/2f0209ad7b845edcde34a9f880fd1c579d99c9bf))
* **ui:** keep the page within the screen next to the sidebar ([36ed3a0](https://github.com/Storyrr/storyrr/commit/36ed3a01c1040fa08e8ebfcfddcebba642999927))
* **ui:** line up a select's label with the text fields beside it ([c68e2ed](https://github.com/Storyrr/storyrr/commit/c68e2edbb26e973ec770ffbe6aa216663578ff5d))
* **ui:** put switch labels beside the switch ([606f923](https://github.com/Storyrr/storyrr/commit/606f9231334508ecad43ee439d64b9cdb5b65957))
* **ui:** render dates in the visitor's time zone on the server ([efb63dc](https://github.com/Storyrr/storyrr/commit/efb63dcf6a8b17bc5a02090d3af1e4f6409292e8))
* **ui:** show the hand cursor on clickable elements ([6a93b5e](https://github.com/Storyrr/storyrr/commit/6a93b5e9a485c16bea5a906152d62f54589235aa))
* **ui:** stop clipping poster cards in Discover rows on hover ([dca7d79](https://github.com/Storyrr/storyrr/commit/dca7d795cbddade8c8f226c52b23abcfbbb3e9d0))
* **ui:** use line tabs for the settings pages ([156fa9b](https://github.com/Storyrr/storyrr/commit/156fa9bd8456fe52075ebd57b6e552126beb7ba3))
* **ui:** use the page select on tablets too for Settings ([b87b120](https://github.com/Storyrr/storyrr/commit/b87b12011760f75f311313b82667989a7b779283))
* **users:** keep user managers from getting the default permissions through a new account ([243faab](https://github.com/Storyrr/storyrr/commit/243faab5b8ee8377ee08981e38920395c756818b))
* **users:** skip imported accounts whose email is already used ([2495b63](https://github.com/Storyrr/storyrr/commit/2495b6396f4a160280ecf13a429e4205d56f6c34))
* **users:** stop user managers from granting permissions they lack ([744efe6](https://github.com/Storyrr/storyrr/commit/744efe6dda01620d4ceecdd356f08c361e394f89))


### Operations

* listen on port 6066 by default ([9a0ebf9](https://github.com/Storyrr/storyrr/commit/9a0ebf97a201630469b45b533f450e8211bbf48e))
