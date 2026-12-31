# Changelog

## [3.3.0](https://github.com/grafana/traces-drilldown/compare/v3.2.1...v3.3.0) (2026-12-31)


### 🎉 Features

* add Traces Drilldown Breakdown charts to notebooks ([#972](https://github.com/grafana/traces-drilldown/issues/972)) ([c1c3bef](https://github.com/grafana/traces-drilldown/commit/c1c3bef2e7da85810fa6e10563360c99727ec3cd))
* embed the Exceptions tab ([#1011](https://github.com/grafana/traces-drilldown/issues/1011)) ([611b086](https://github.com/grafana/traces-drilldown/commit/611b0866797c5dacc40dc70fa603841987113a32))


### 🐛 Bug Fixes

* adjust spacing between label and radio ([#1052](https://github.com/grafana/traces-drilldown/issues/1052)) ([ffdc242](https://github.com/grafana/traces-drilldown/commit/ffdc2420f6395a958f117a182875fbc57a0a165f))
* keep trace list loading skeleton inside its panel ([#1057](https://github.com/grafana/traces-drilldown/issues/1057)) ([922cf7b](https://github.com/grafana/traces-drilldown/commit/922cf7baccc8637ab2f2dd449bdedf0e6f9b63ea))
* **security/high/:** update dependency ws to v8.23.2 [security] ([#1068](https://github.com/grafana/traces-drilldown/issues/1068)) ([17349f7](https://github.com/grafana/traces-drilldown/commit/17349f7e206570f106e48c6001f343e88c578151))
* **security/high/:** update dependency ws to v8.23.4 [security] ([#1070](https://github.com/grafana/traces-drilldown/issues/1070)) ([4954c64](https://github.com/grafana/traces-drilldown/commit/4954c64bd9a93a172e8056b1ed80af5d91ce5a2f))
* **security/low/:** update dependency minimatch@^10 to v11.0.10 [security] ([#1046](https://github.com/grafana/traces-drilldown/issues/1046)) ([339a7a4](https://github.com/grafana/traces-drilldown/commit/339a7a4dcbef0bbf650af34e87091893c9ef1b1f))
* **security/low/:** update dependency minimatch@^11 to v11.0.10 [security] ([#1047](https://github.com/grafana/traces-drilldown/issues/1047)) ([0393428](https://github.com/grafana/traces-drilldown/commit/03934286da1e180003c5f55af883f4eab1d84f31))
* **security/medium/:** update dependency minimatch@^10 to v11.0.25 [security] ([#1064](https://github.com/grafana/traces-drilldown/issues/1064)) ([c42cd28](https://github.com/grafana/traces-drilldown/commit/c42cd2877b482e8541ff2543330667d253a8d55b))
* **security/medium/:** update dependency minimatch@^11 to v11.0.25 [security] ([#1065](https://github.com/grafana/traces-drilldown/issues/1065)) ([bd8addf](https://github.com/grafana/traces-drilldown/commit/bd8addf2eb2643b414b4473a391eb01b27ba88fb))
* **security/medium/:** update dependency semver to v7.8.6 [security] ([#1055](https://github.com/grafana/traces-drilldown/issues/1055)) ([f790049](https://github.com/grafana/traces-drilldown/commit/f7900494381b5d034d9cd2010d7546da8987a38a))
* **security/medium/:** update dependency ua-parser-js to v2.0.11 [security] ([#1063](https://github.com/grafana/traces-drilldown/issues/1063)) ([7032206](https://github.com/grafana/traces-drilldown/commit/7032206b998b67d630b024e20373e14db9f89eff))


### 📝 Documentation

* Remove committed image from synced documentation ([#1051](https://github.com/grafana/traces-drilldown/issues/1051)) ([746b253](https://github.com/grafana/traces-drilldown/commit/746b2530c5faa2952616222d24f5e9db57cd5578))


### 🤖 Continuous Integrations

* bump plugin workflows to v13 ([#1050](https://github.com/grafana/traces-drilldown/issues/1050)) ([8aadcbb](https://github.com/grafana/traces-drilldown/commit/8aadcbb39c828f72a5e3712accaba27db45aebe8))
* migrate get-vault-secrets to v2.2.1 ([#1053](https://github.com/grafana/traces-drilldown/issues/1053)) ([8e28ca3](https://github.com/grafana/traces-drilldown/commit/8e28ca32a2db00c237791953ca7eef57a278ac78))
* re-run Assistant approval check when a review is submitted ([#1058](https://github.com/grafana/traces-drilldown/issues/1058)) ([0d19f65](https://github.com/grafana/traces-drilldown/commit/0d19f65c15bea19e35c81d3cea6839e1b1b1d20e))

## [3.2.1](https://github.com/grafana/traces-drilldown/compare/v3.2.0...v3.2.1) (2026-12-07)


### 🐛 Bug Fixes

* align saved query icons, labels, and order with the panel editor ([#1017](https://github.com/grafana/traces-drilldown/issues/1017)) ([91d840b](https://github.com/grafana/traces-drilldown/commit/91d840b18e03fade012d2f8e4b878ee1ba237824))
* **deps:** override vulnerable i18next dependency ([#1019](https://github.com/grafana/traces-drilldown/issues/1019)) ([5ccfa91](https://github.com/grafana/traces-drilldown/commit/5ccfa91644e7c7a7565a0a4ab67fb987e74e428a))
* **deps:** resolve pnpm audit vulnerabilities ([#1005](https://github.com/grafana/traces-drilldown/issues/1005)) ([081f929](https://github.com/grafana/traces-drilldown/commit/081f9299dcf1b3b389e9ddf1042bcc364b3dcc9e))
* preserve filter types during normalization ([#1013](https://github.com/grafana/traces-drilldown/issues/1013)) ([e050656](https://github.com/grafana/traces-drilldown/commit/e0506565b8fe10b4e27dff8887bbd8bb7e51bd1f))
* preserve grouping across view changes ([#1042](https://github.com/grafana/traces-drilldown/issues/1042)) ([04592fa](https://github.com/grafana/traces-drilldown/commit/04592fab1bbe8c1a3c8e1d2b376dc9ac961f56f4))
* preserve trace column picker scope ([#1045](https://github.com/grafana/traces-drilldown/issues/1045)) ([03734a2](https://github.com/grafana/traces-drilldown/commit/03734a2ef0ee1bd8614766c07e75a5b36210919e))
* prevent duplicate subpaths in log links ([#997](https://github.com/grafana/traces-drilldown/issues/997)) ([1f6f933](https://github.com/grafana/traces-drilldown/commit/1f6f933315b5f1a4a685e0c4b0f119d1c16202af))
* resolve intrinsic aliases in breakdowns ([#1004](https://github.com/grafana/traces-drilldown/issues/1004)) ([83d1146](https://github.com/grafana/traces-drilldown/commit/83d11467e87a49688034c522b413f48ec302b1ff))
* **security/high/:** update dependency ws to v8.23.0 [security] ([#1035](https://github.com/grafana/traces-drilldown/issues/1035)) ([a946af4](https://github.com/grafana/traces-drilldown/commit/a946af405a47af8bf50784f73fb5e98e3b8d7285))
* **security/medium/:** update dependency glob to v14.0.6 [security] ([#1025](https://github.com/grafana/traces-drilldown/issues/1025)) ([717ff57](https://github.com/grafana/traces-drilldown/commit/717ff57e2a6b027cc49423e6c4a824fe4d1028e1))
* show query errors in the traces list ([#1028](https://github.com/grafana/traces-drilldown/issues/1028)) ([e3fedc2](https://github.com/grafana/traces-drilldown/commit/e3fedc2ec5ac5c5f9b8c281def3849dbaa7d2a66))


### ♻️ Code Refactoring

* **attributes:** remove redundant favorite star color override ([#1016](https://github.com/grafana/traces-drilldown/issues/1016)) ([ce62065](https://github.com/grafana/traces-drilldown/commit/ce620655288f510a333264571b5eb8d0319e05a5))
* use shared EmptyState for empty Traces Drilldown results ([#1015](https://github.com/grafana/traces-drilldown/issues/1015)) ([8e92b52](https://github.com/grafana/traces-drilldown/commit/8e92b52d5d01c8a732c61eb766ac9f5106c49c9c))


### 🧪 Tests

* add stable selectors for traces drilldown journeys ([#1008](https://github.com/grafana/traces-drilldown/issues/1008)) ([01b5f3a](https://github.com/grafana/traces-drilldown/commit/01b5f3ab630b35b0b4558e11df83c1b9985d6f73))


### 🧹 Chore

* **build:** migrate webpack to Rspack ([#1003](https://github.com/grafana/traces-drilldown/issues/1003)) ([54a8a1e](https://github.com/grafana/traces-drilldown/commit/54a8a1e0011d30d6cecc40b1a9c6017b105b5efe))
* bump @grafana/create-plugin configuration to 10.0.0 ([#1021](https://github.com/grafana/traces-drilldown/issues/1021)) ([eb8ced2](https://github.com/grafana/traces-drilldown/commit/eb8ced227a6f303e71214442630f70e9fdcc5e19))
* **deps:** bumps @grafana/scenes to 9.2.2 ([#1000](https://github.com/grafana/traces-drilldown/issues/1000)) ([34a366c](https://github.com/grafana/traces-drilldown/commit/34a366c7c09cc3dd4b59e099c1306ce72f18efbb))
* **deps:** update dependency @lezer/common to v1.5.7 ([#1022](https://github.com/grafana/traces-drilldown/issues/1022)) ([d17f527](https://github.com/grafana/traces-drilldown/commit/d17f5274d0289603f71d19f4906f0bb4da2abb13))
* **deps:** update dependency @swc/core to v1.16.22 ([#1023](https://github.com/grafana/traces-drilldown/issues/1023)) ([2c1dc50](https://github.com/grafana/traces-drilldown/commit/2c1dc501e38897a4a8d4d5b5237dc4506ac5bc18))
* **deps:** update dependency @swc/helpers to v0.5.24 ([#1024](https://github.com/grafana/traces-drilldown/issues/1024)) ([fcbc202](https://github.com/grafana/traces-drilldown/commit/fcbc202c11af5a33b820f3e190fd5ac0b0a4cf1d))
* **deps:** update dependency @testing-library/user-event to v14.6.13 ([#1026](https://github.com/grafana/traces-drilldown/issues/1026)) ([eece8d9](https://github.com/grafana/traces-drilldown/commit/eece8d9915ffbb4e5b3ddc8cad5a637b0ae4a086))
* **deps:** update dependency @types/lodash to v4.17.28 ([#1027](https://github.com/grafana/traces-drilldown/issues/1027)) ([e2319cd](https://github.com/grafana/traces-drilldown/commit/e2319cd884d297c54ee94d458088a060be830cf6))
* **deps:** update dependency @types/react to v18.3.32 ([#1029](https://github.com/grafana/traces-drilldown/issues/1029)) ([8733ed3](https://github.com/grafana/traces-drilldown/commit/8733ed38db1c1ecedf84130f3f32b440995810bb))
* **deps:** update dependency eslint-config-prettier to v10.1.9 ([#1030](https://github.com/grafana/traces-drilldown/issues/1030)) ([6d3bcde](https://github.com/grafana/traces-drilldown/commit/6d3bcde7a191b34fd10b0dce3685650c0ee51758))
* **deps:** update dependency jest-canvas-mock to v2.5.8 ([#1031](https://github.com/grafana/traces-drilldown/issues/1031)) ([19f5ce2](https://github.com/grafana/traces-drilldown/commit/19f5ce2018b2ea7c712263fd77099907be102779))
* **deps:** update dependency semver to v7.8.6 ([#1032](https://github.com/grafana/traces-drilldown/issues/1032)) ([4613dd4](https://github.com/grafana/traces-drilldown/commit/4613dd4d0f253efb4ef8b6c7b7ccf1e46ff165e1))
* **deps:** update grafana/tempo docker tag to v2.10.10 ([#998](https://github.com/grafana/traces-drilldown/issues/998)) ([100e95e](https://github.com/grafana/traces-drilldown/commit/100e95e10964c35d0d07bcb5ec77ef30ee453203))
* **deps:** update node.js to v24.22.3 ([#1033](https://github.com/grafana/traces-drilldown/issues/1033)) ([ba41c22](https://github.com/grafana/traces-drilldown/commit/ba41c22d7e9a1bc2bcdc3d4bfaa2ff41d71a75f8))
* **deps:** update pnpm/action-setup action to v6.1.1 ([#1034](https://github.com/grafana/traces-drilldown/issues/1034)) ([31deb79](https://github.com/grafana/traces-drilldown/commit/31deb79b5be7afa255b7f3138f54d64962d2949e))
* update packages ([#1037](https://github.com/grafana/traces-drilldown/issues/1037)) ([9d1e4dd](https://github.com/grafana/traces-drilldown/commit/9d1e4dd07643904ecd2cee51ad74dd8d0ffe9917))
* update references ([#1001](https://github.com/grafana/traces-drilldown/issues/1001)) ([b6f395b](https://github.com/grafana/traces-drilldown/commit/b6f395b0504e2e2684fe058f496bf918d073eabb))

## [3.2.0](https://github.com/grafana/traces-drilldown/compare/v3.1.0...v3.2.0) (2026-11-03)


### 🎉 Features

* bump @grafana/sign-plugin and node version ([#975](https://github.com/grafana/traces-drilldown/issues/975)) ([f9268d3](https://github.com/grafana/traces-drilldown/commit/f9268d3ea688fad64321610b0c1b118768141315))
* lazy load panels in breakdown view ([#982](https://github.com/grafana/traces-drilldown/issues/982)) ([713376d](https://github.com/grafana/traces-drilldown/commit/713376dc0f4c1bcbeb0101dbd055c61e3d6ed308))


### 🐛 Bug Fixes

* **ci:** bump bundle-types action to the signed-commit release ([#983](https://github.com/grafana/traces-drilldown/issues/983)) ([0dfe5d5](https://github.com/grafana/traces-drilldown/commit/0dfe5d550030ee238c74603473bb32daf1393fe7))
* keep a filtered attribute selectable in Breakdown unless it is pinned with = ([#985](https://github.com/grafana/traces-drilldown/issues/985)) ([9555955](https://github.com/grafana/traces-drilldown/commit/95559551acc0e52f72c7def89ea07f942b6dd911))
* **security/medium/:** update dependency glob to v14 [security] ([#987](https://github.com/grafana/traces-drilldown/issues/987)) ([4fa7aee](https://github.com/grafana/traces-drilldown/commit/4fa7aeeb8f49824e79e0a12554d851ffed301a88))


### 🧹 Chore

* bump @grafana/create-plugin configuration to 7.17.0 ([#993](https://github.com/grafana/traces-drilldown/issues/993)) ([e458aca](https://github.com/grafana/traces-drilldown/commit/e458aca3e10566295f64c319dbb760a3c97dcf0a))
* **deps:** lock file maintenance ([#977](https://github.com/grafana/traces-drilldown/issues/977)) ([984b1df](https://github.com/grafana/traces-drilldown/commit/984b1df7754a72bb8fede0cefaf43fac3ef36b07))
* **deps:** update dependency @swc/core to v1.16.20 ([#989](https://github.com/grafana/traces-drilldown/issues/989)) ([9be6fba](https://github.com/grafana/traces-drilldown/commit/9be6fbaf098d54733048f2be11bb2ce72b482b2b))
* **deps:** update dependency @testing-library/user-event to v14.6.8 ([#990](https://github.com/grafana/traces-drilldown/issues/990)) ([41b6978](https://github.com/grafana/traces-drilldown/commit/41b6978ee73b4dfda22ff9f52269a148246c6f8e))
* **deps:** update dependency @types/lodash to v4.17.27 ([#991](https://github.com/grafana/traces-drilldown/issues/991)) ([9b9ee48](https://github.com/grafana/traces-drilldown/commit/9b9ee484ba5dda50900d3d9bc55e5532d06e750d))
* **eslint:** reduce react-hooks warnings ([#978](https://github.com/grafana/traces-drilldown/issues/978)) ([e522d2d](https://github.com/grafana/traces-drilldown/commit/e522d2de38dde50dbc5c17c2bf8baf4355d7eb30))
* glob fix ([#992](https://github.com/grafana/traces-drilldown/issues/992)) ([64b7364](https://github.com/grafana/traces-drilldown/commit/64b73649b115646bf74b97e5116b365a12a8d2c0))

## [3.1.0](https://github.com/grafana/traces-drilldown/compare/v3.0.0...v3.1.0) (2026-10-22)


### 🎉 Features

* remove outdated config usages ([#974](https://github.com/grafana/traces-drilldown/issues/974)) ([64e2d0f](https://github.com/grafana/traces-drilldown/commit/64e2d0f978f2be7b144312b904d889915707a532))
* replace config.datasources with getDataSourceInstanceList ([#964](https://github.com/grafana/traces-drilldown/issues/964)) ([c6bcefd](https://github.com/grafana/traces-drilldown/commit/c6bcefdcb44a7fee1cac59e3c1e5f8cb3fcb25d5))
* use OpenFeature providers from @grafana/runtime ([#959](https://github.com/grafana/traces-drilldown/issues/959)) ([3cc7107](https://github.com/grafana/traces-drilldown/commit/3cc7107484ff172c920a3eb1df5021480a194d8e))


### 🐛 Bug Fixes

* use body font size for tab descriptions ([#971](https://github.com/grafana/traces-drilldown/issues/971)) ([c99a9c3](https://github.com/grafana/traces-drilldown/commit/c99a9c3339b17c3d749e9e64efaafa3de9493dd2))


### ⚡️ Performance Improvements

* remove annotations from breakdown tiles ([#966](https://github.com/grafana/traces-drilldown/issues/966)) ([60651de](https://github.com/grafana/traces-drilldown/commit/60651de863c5404c514f2ccab6a38e942b251444))


### 🧹 Chore

* bump xk6-client-tracing devenv image to v0.0.11 ([#973](https://github.com/grafana/traces-drilldown/issues/973)) ([a1aaeea](https://github.com/grafana/traces-drilldown/commit/a1aaeea45ef00cfdcff77ea8e9be6877bbad7b18))
* **deps:** lock file maintenance ([#961](https://github.com/grafana/traces-drilldown/issues/961)) ([350e3b1](https://github.com/grafana/traces-drilldown/commit/350e3b1d8c30315212aa47d041c118903864221b))
* **deps:** lock file maintenance ([#968](https://github.com/grafana/traces-drilldown/issues/968)) ([4920306](https://github.com/grafana/traces-drilldown/commit/492030603dd33613f7becb68bceae84436abf6df))
* **deps:** update to @grafana/eslint-config v10 via create-plugin ([#957](https://github.com/grafana/traces-drilldown/issues/957)) ([5e7a7e1](https://github.com/grafana/traces-drilldown/commit/5e7a7e11c889675d4e22945e87515293a623c179))
* generate exception spans in the local Tempo devenv ([#970](https://github.com/grafana/traces-drilldown/issues/970)) ([66c23d5](https://github.com/grafana/traces-drilldown/commit/66c23d5ca372332deca541baf7ddd3b16d3e760d))

## [3.0.0](https://github.com/grafana/traces-drilldown/compare/v2.2.1...v3.0.0) (2026-10-12)


### ⚠ BREAKING CHANGES

* **deps:** raise Grafana dependency to >=13.1.0 ([#924](https://github.com/grafana/traces-drilldown/issues/924))

### 🐛 Bug Fixes

* normalize if value type feature is enabled ([#960](https://github.com/grafana/traces-drilldown/issues/960)) ([bf360e8](https://github.com/grafana/traces-drilldown/commit/bf360e8caa2d414b807628c780d179ae73da13b8))
* **security/high/:** update dependency brace-expansion@^1 to v1.1.21 [security] ([#927](https://github.com/grafana/traces-drilldown/issues/927)) ([d38fe44](https://github.com/grafana/traces-drilldown/commit/d38fe44b6e7e4b2ba55876465562256c09b8f80c))


### 📝 Documentation

* require signed commits in CONTRIBUTING and UI screenshots ([#922](https://github.com/grafana/traces-drilldown/issues/922)) ([ccf394b](https://github.com/grafana/traces-drilldown/commit/ccf394b5d43d1ecf40b18814085f079e70e84a44))


### 🤖 Continuous Integrations

* bump bundle-types to v1.0.4 for signed commits ([#912](https://github.com/grafana/traces-drilldown/issues/912)) ([156b994](https://github.com/grafana/traces-drilldown/commit/156b9940ac80a3881a0860e7b61d4214a76f2da3))


### 🧹 Chore

* bump @grafana/create-plugin configuration to 7.11.0 ([#930](https://github.com/grafana/traces-drilldown/issues/930)) ([eb911bd](https://github.com/grafana/traces-drilldown/commit/eb911bd14de2472afd8722b1e8708075d09e8882))
* **deps:** add and use @grafana/plugin-compat ([#911](https://github.com/grafana/traces-drilldown/issues/911)) ([c7c156c](https://github.com/grafana/traces-drilldown/commit/c7c156c00d35e9d769ef05f0a5915925911f0563))
* **deps:** lock file maintenance ([#901](https://github.com/grafana/traces-drilldown/issues/901)) ([0d6cd3e](https://github.com/grafana/traces-drilldown/commit/0d6cd3e5064ca6120d0d0bbac60f60b25198426f))
* **deps:** lock file maintenance ([#925](https://github.com/grafana/traces-drilldown/issues/925)) ([48d2976](https://github.com/grafana/traces-drilldown/commit/48d2976775186f3ea0e274659e3d8238137854f4))
* **deps:** lock file maintenance ([#953](https://github.com/grafana/traces-drilldown/issues/953)) ([d3694bf](https://github.com/grafana/traces-drilldown/commit/d3694bf34bfa230b264d00f5dbc110604a63fb74))
* **deps:** raise Grafana dependency to &gt;=13.1.0 ([#924](https://github.com/grafana/traces-drilldown/issues/924)) ([52a6e5e](https://github.com/grafana/traces-drilldown/commit/52a6e5e2db69fed3b8db158fc65f0759768adc24))
* **deps:** replace all getDatasourceSrv calls ([#916](https://github.com/grafana/traces-drilldown/issues/916)) ([5cda06a](https://github.com/grafana/traces-drilldown/commit/5cda06a50aebd48c8772f1af7d316dbe2673aaf6))
* **deps:** update actions/checkout action to v6.1.0 ([#941](https://github.com/grafana/traces-drilldown/issues/941)) ([55eeccf](https://github.com/grafana/traces-drilldown/commit/55eeccff19b9b62db2249c7e303b005637bdfb0d))
* **deps:** update actions/setup-node action to v6.5.0 ([#942](https://github.com/grafana/traces-drilldown/issues/942)) ([3c60cf0](https://github.com/grafana/traces-drilldown/commit/3c60cf0207bfa1cf6f1b48493867235e54a476ab))
* **deps:** update actions/stale action to v10.4.0 ([#944](https://github.com/grafana/traces-drilldown/issues/944)) ([80e3602](https://github.com/grafana/traces-drilldown/commit/80e3602f2ce8e8d3e78a0cbee0ef742123fce487))
* **deps:** update copy-webpack-plugin, knip, and dependency overrides ([#956](https://github.com/grafana/traces-drilldown/issues/956)) ([02496a5](https://github.com/grafana/traces-drilldown/commit/02496a588ff1ce35bbf265dc798111f9f54bc008))
* **deps:** update dependency @swc/core to v1.16.2 ([#931](https://github.com/grafana/traces-drilldown/issues/931)) ([e28b687](https://github.com/grafana/traces-drilldown/commit/e28b687d95e84cd12cab7ee18f678791b21b602e))
* **deps:** update dependency i18next-cli to v1.74.2 ([#946](https://github.com/grafana/traces-drilldown/issues/946)) ([655b51a](https://github.com/grafana/traces-drilldown/commit/655b51a5acea44f2c5aa367c7cebbcdd6686cca9))
* **deps:** update dependency lefthook to v2.1.14 ([#932](https://github.com/grafana/traces-drilldown/issues/932)) ([67b1851](https://github.com/grafana/traces-drilldown/commit/67b185107bf2c0dea030421ddc843ae6f843e3d0))
* **deps:** update dependency prettier to v3.9.9 ([#933](https://github.com/grafana/traces-drilldown/issues/933)) ([27b5554](https://github.com/grafana/traces-drilldown/commit/27b5554a15c3e9a27915c79148fbb01b8ea119bd))
* **deps:** update eslint ([#934](https://github.com/grafana/traces-drilldown/issues/934)) ([7a27184](https://github.com/grafana/traces-drilldown/commit/7a271845da98360ed4d3311576e13ddc174b9451))
* **deps:** update grafana/grafana-enterprise docker tag to v13.2.2 ([#948](https://github.com/grafana/traces-drilldown/issues/948)) ([1e65764](https://github.com/grafana/traces-drilldown/commit/1e65764d3c00467dfd1df643e62f75eb10688050))
* **deps:** update grafana/shared-workflows/lint-pr-title action to v1.2.4 ([#935](https://github.com/grafana/traces-drilldown/issues/935)) ([cfc09bd](https://github.com/grafana/traces-drilldown/commit/cfc09bd5e63256ea8384e2828275ba488a0ef29b))
* **deps:** update grafana/tempo docker tag to v2.10.5 ([#937](https://github.com/grafana/traces-drilldown/issues/937)) ([d378312](https://github.com/grafana/traces-drilldown/commit/d378312bdae2df2c094f8a4f8ef17370cc35a79e))
* **deps:** update pnpm to v11.28.1 ([#950](https://github.com/grafana/traces-drilldown/issues/950)) ([4027c2c](https://github.com/grafana/traces-drilldown/commit/4027c2c8506f1f439aa22af78f297b41ed9c332a))
* **deps:** update pnpm/action-setup action to v6.1.0 ([#951](https://github.com/grafana/traces-drilldown/issues/951)) ([47aba34](https://github.com/grafana/traces-drilldown/commit/47aba34060258811bed1564000e1fb4c9f2991f0))
* **deps:** update testing library ([#939](https://github.com/grafana/traces-drilldown/issues/939)) ([8c45259](https://github.com/grafana/traces-drilldown/commit/8c452598f7d3e9e3b81873b9a83dac479a8740ac))
* **deps:** update webpack ([#940](https://github.com/grafana/traces-drilldown/issues/940)) ([9716685](https://github.com/grafana/traces-drilldown/commit/97166858b26a0d40dbfff4105fdd4b49b1c423ce))
* Fix pnpm-lock ([#921](https://github.com/grafana/traces-drilldown/issues/921)) ([6153cf4](https://github.com/grafana/traces-drilldown/commit/6153cf4861254e1da9f48fdcc2c5e0f627416a8b))
* **i18n:** expose all supported languages ([#918](https://github.com/grafana/traces-drilldown/issues/918)) ([5585c24](https://github.com/grafana/traces-drilldown/commit/5585c2438315ee98dfa221afb580067cd50dfacd))
* reduce overrides ([#929](https://github.com/grafana/traces-drilldown/issues/929)) ([ec9357f](https://github.com/grafana/traces-drilldown/commit/ec9357fa4ed7acd0f4132da66b915b1e06f2b038))
* Remove unused Asserts addedComponents manifest entry ([#955](https://github.com/grafana/traces-drilldown/issues/955)) ([4713990](https://github.com/grafana/traces-drilldown/commit/4713990df4ad39193e47359e2cbb8ca42504e439))
* upgrade moment ([#928](https://github.com/grafana/traces-drilldown/issues/928)) ([dca219f](https://github.com/grafana/traces-drilldown/commit/dca219fe247ce92693f4753c38197c7834dce7a6))

## [2.2.1](https://github.com/grafana/traces-drilldown/compare/v2.2.0...v2.2.1) (2026-09-22)


### 🐛 Bug Fixes

* **deps:** align React Router with Grafana runtime ([#904](https://github.com/grafana/traces-drilldown/issues/904)) ([fbfb8f8](https://github.com/grafana/traces-drilldown/commit/fbfb8f84ca0127f31a59aa276793848c32bb7d7a))
* **deps:** bump pnpm overrides for CVE remediation ([#893](https://github.com/grafana/traces-drilldown/issues/893)) ([05cb858](https://github.com/grafana/traces-drilldown/commit/05cb858db20b975ef51a84b7c838d30690a25182))
* Fixes for new visual refresh theme ([#871](https://github.com/grafana/traces-drilldown/issues/871)) ([9a5a373](https://github.com/grafana/traces-drilldown/commit/9a5a37385eaefbbea1c6331b55085224345a910c))
* initialize i18n before embedded Trace Exploration mounts ([#892](https://github.com/grafana/traces-drilldown/issues/892)) ([611ba38](https://github.com/grafana/traces-drilldown/commit/611ba38169b02c2f458d90f7c254a82a4a9916d2))
* keep trace drawer from covering Grafana Assistant ([#909](https://github.com/grafana/traces-drilldown/issues/909)) ([07a8b83](https://github.com/grafana/traces-drilldown/commit/07a8b8391fa5935b4e2f91efef309ae77f899770))
* quote filter values by value type ([#862](https://github.com/grafana/traces-drilldown/issues/862)) ([7abaf3f](https://github.com/grafana/traces-drilldown/commit/7abaf3fce5557aa494f558cc7b8e09e90117f064))
* **security/high/:** update pnpm to v11.11.0 [security] ([#888](https://github.com/grafana/traces-drilldown/issues/888)) ([2ecf4b6](https://github.com/grafana/traces-drilldown/commit/2ecf4b66ce35f7f7178122c71eb135adcee1014e))
* skip duration filter without latency ([#890](https://github.com/grafana/traces-drilldown/issues/890)) ([22edd49](https://github.com/grafana/traces-drilldown/commit/22edd498f65daaa65b7202baca683b55019c0550))
* use locationUtil.assureBaseUrl for subpath URLs ([#875](https://github.com/grafana/traces-drilldown/issues/875)) ([9694c86](https://github.com/grafana/traces-drilldown/commit/9694c86a003d97ad90ba8682f9728d2b91cffd38))


### 🧪 Tests

* add primary signal option test ids ([#883](https://github.com/grafana/traces-drilldown/issues/883)) ([5983f7a](https://github.com/grafana/traces-drilldown/commit/5983f7aeddfc850677e3e1ee50beb5370d550d6f))


### 🧹 Chore

* add Prettier pre-commit hook ([#867](https://github.com/grafana/traces-drilldown/issues/867)) ([0c6f709](https://github.com/grafana/traces-drilldown/commit/0c6f709ddf4a3fc46f50f0518a40ecfc803288fe))
* Align Traces Drilldown with Grafana visual refresh ([#905](https://github.com/grafana/traces-drilldown/issues/905)) ([0c401f9](https://github.com/grafana/traces-drilldown/commit/0c401f9812efd3b601cc3c0658bf8f9da27de8c5))
* bump @grafana/create-plugin configuration to 7.10.0 ([#879](https://github.com/grafana/traces-drilldown/issues/879)) ([ec5bc06](https://github.com/grafana/traces-drilldown/commit/ec5bc06418302629751642d19eb5834ed63f1c08))
* **ci:** bump create-plugin-update to v2.0.4 ([#878](https://github.com/grafana/traces-drilldown/issues/878)) ([90e485a](https://github.com/grafana/traces-drilldown/commit/90e485ac0fe66f5c6d0c874eb0489b00474bb418))
* **deps:** bump @grafana/scenes to 8.16.0 ([#865](https://github.com/grafana/traces-drilldown/issues/865)) ([54872e1](https://github.com/grafana/traces-drilldown/commit/54872e12e7b18fd35bcf81ebdfb527cf4295b91f))
* **deps:** update dependency @types/react to v18.3.31 ([#885](https://github.com/grafana/traces-drilldown/issues/885)) ([7f85491](https://github.com/grafana/traces-drilldown/commit/7f85491ca06047eaab6c1bf2fd915008c760bfb9))
* **deps:** update dependency lefthook to v2.1.12 ([#887](https://github.com/grafana/traces-drilldown/issues/887)) ([c5f8ee1](https://github.com/grafana/traces-drilldown/commit/c5f8ee1d6ee8e0b6e11c83d38c444b79b1c209ad))
* **i18n:** update crowdin action ([#899](https://github.com/grafana/traces-drilldown/issues/899)) ([22d5bdf](https://github.com/grafana/traces-drilldown/commit/22d5bdffbaea70153eaf1cb90f13c31fe4f08a86))
* **k8s:** switches updatePluginSettings to k8s ([#902](https://github.com/grafana/traces-drilldown/issues/902)) ([c10b99a](https://github.com/grafana/traces-drilldown/commit/c10b99aa16b2e5bb89bcddf8bb7aa8bf11a9fb90))
* move codeowners to whole drilldown squad ([#897](https://github.com/grafana/traces-drilldown/issues/897)) ([8d88a37](https://github.com/grafana/traces-drilldown/commit/8d88a376ca522f15d7a92df44b260147d9e707ef))
* Update packages ([#881](https://github.com/grafana/traces-drilldown/issues/881)) ([d054d63](https://github.com/grafana/traces-drilldown/commit/d054d63cb0588184d6e676667828029fbbf7351b))
* updates keywords and navigation name in plugin.json ([#891](https://github.com/grafana/traces-drilldown/issues/891)) ([74b8d91](https://github.com/grafana/traces-drilldown/commit/74b8d91b5da04dd6f9ce3ab372f9015370cc931c))
* Upgrade workspace overrides ([#895](https://github.com/grafana/traces-drilldown/issues/895)) ([ebeb3f2](https://github.com/grafana/traces-drilldown/commit/ebeb3f2cb01dd7cf75b23eead53354307e9f67c0))
* Use panel background for embedded sticky header ([#908](https://github.com/grafana/traces-drilldown/issues/908)) ([a8400f5](https://github.com/grafana/traces-drilldown/commit/a8400f56405f2e2b214055a8966bd745059c36b2))

## [2.2.0](https://github.com/grafana/traces-drilldown/compare/v2.1.0...v2.2.0) (2026-08-24)


### 🎉 Features

* Add Faro instrumentation ([#869](https://github.com/grafana/traces-drilldown/issues/869)) ([2edd9c9](https://github.com/grafana/traces-drilldown/commit/2edd9c93c8730e7e47475995e9e2976f8e8b0ac4))
* **breakdown:** reserve green for success, use blue for neutral rate ([#814](https://github.com/grafana/traces-drilldown/issues/814)) ([5486fe6](https://github.com/grafana/traces-drilldown/commit/5486fe668baf6fb49a3db885e54fa5205baf9472))


### 🐛 Bug Fixes

* always show panel menus and use secondary Include/Exclude buttons ([#873](https://github.com/grafana/traces-drilldown/issues/873)) ([d355e5b](https://github.com/grafana/traces-drilldown/commit/d355e5b00df716aad9dbe6df980497d0b2b2a417))
* dataframe for root cause latency could also be SearchResponse ([#752](https://github.com/grafana/traces-drilldown/issues/752)) ([957e4f7](https://github.com/grafana/traces-drilldown/commit/957e4f77dc0769e037cde4e4dc968f098ec29f1e))
* **deps:** bump pnpm overrides for CVE remediation ([#826](https://github.com/grafana/traces-drilldown/issues/826)) ([1e5bc09](https://github.com/grafana/traces-drilldown/commit/1e5bc099a2ee525049d9ab4d15957b346c7b961c))
* **deps:** bump pnpm overrides for CVE remediation ([#852](https://github.com/grafana/traces-drilldown/issues/852)) ([ab6a1a9](https://github.com/grafana/traces-drilldown/commit/ab6a1a9d8fbe1da79676dd7d8289e7dda5e2505e))
* **deps:** bump pnpm overrides for CVE remediation ([#857](https://github.com/grafana/traces-drilldown/issues/857)) ([968b017](https://github.com/grafana/traces-drilldown/commit/968b017f92c71aaae70d53c6e0487281622e92e3))
* **deps:** resolve pnpm audit vulnerabilities ([#819](https://github.com/grafana/traces-drilldown/issues/819)) ([5b51dab](https://github.com/grafana/traces-drilldown/commit/5b51dab256e755a4cac29f727b27960b2ba0588b))
* ignore attribute changes that are not human ([#853](https://github.com/grafana/traces-drilldown/issues/853)) ([a948c9b](https://github.com/grafana/traces-drilldown/commit/a948c9b62de3d0d87677247fd84c9602dcad1d53))
* preserve tab browser history ([#866](https://github.com/grafana/traces-drilldown/issues/866)) ([6270205](https://github.com/grafana/traces-drilldown/commit/62702058ba3aab4e56c0649d0b448ddd66b2a221))
* **release-please:** Update release-please action to version 2.0.2 ([#860](https://github.com/grafana/traces-drilldown/issues/860)) ([ec1266b](https://github.com/grafana/traces-drilldown/commit/ec1266bd4c9756b9ddcc8245710174b8f61e0afd))
* respect appSubUrl in trace-to-logs data links ([#785](https://github.com/grafana/traces-drilldown/issues/785)) ([b013dc7](https://github.com/grafana/traces-drilldown/commit/b013dc7f76dcd83e0a47c55d77a964c86b34541d))
* Scroll to trace in structure tab ([#827](https://github.com/grafana/traces-drilldown/issues/827)) ([66ecf28](https://github.com/grafana/traces-drilldown/commit/66ecf288993ae40eb8a11cf177f17fc59b0e06b9))
* **security/high/:** update pnpm to v11.8.0 [security] ([#804](https://github.com/grafana/traces-drilldown/issues/804)) ([31dd2a8](https://github.com/grafana/traces-drilldown/commit/31dd2a83881a286fbe1da194adad1a3f11e41f36))
* **security/medium/:** update dependency protobufjs to v7.6.5 [security] ([#817](https://github.com/grafana/traces-drilldown/issues/817)) ([c5bba01](https://github.com/grafana/traces-drilldown/commit/c5bba01320eac4c962f1033c9dbd998aaeda1290))
* **security/medium/:** update dependency react-router-dom to v6.30.5 [security] ([#859](https://github.com/grafana/traces-drilldown/issues/859)) ([fa64f59](https://github.com/grafana/traces-drilldown/commit/fa64f5905dd17700b9b702610065cb372495d8ff))
* **seeker:** keep relative range on refresh ([#834](https://github.com/grafana/traces-drilldown/issues/834)) ([81a1ad6](https://github.com/grafana/traces-drilldown/commit/81a1ad6bc7f31816f816f87cb8fab3e377098b53))
* **seeker:** keep resize handles updating range ([#846](https://github.com/grafana/traces-drilldown/issues/846)) ([5143690](https://github.com/grafana/traces-drilldown/commit/5143690e288770ceda199fd67abdc5bb99baa21e))
* stop duplicate history entries on load ([#849](https://github.com/grafana/traces-drilldown/issues/849)) ([f3c99d7](https://github.com/grafana/traces-drilldown/commit/f3c99d7cb495e144a3332b341e27552d7734a501))


### 📝 Documentation

* Add GenAI policy, contributor guide updates and issue templates ([#811](https://github.com/grafana/traces-drilldown/issues/811)) ([89a2a90](https://github.com/grafana/traces-drilldown/commit/89a2a90d8f5b7e9736104cf66711b22be3ccd4de))
* sync Traces Drilldown docs with v2.0.3 UI ([#828](https://github.com/grafana/traces-drilldown/issues/828)) ([2584b28](https://github.com/grafana/traces-drilldown/commit/2584b289d661e1bb78cb1e551355fed1e274b603))


### 🧪 Tests

* suppress i18next support notice ([#835](https://github.com/grafana/traces-drilldown/issues/835)) ([bcc1b79](https://github.com/grafana/traces-drilldown/commit/bcc1b798ed2ddab3453af328cf8628ffeff8325f))


### 🧹 Chore

* add CODEOWNERS file ([#851](https://github.com/grafana/traces-drilldown/issues/851)) ([a416a4b](https://github.com/grafana/traces-drilldown/commit/a416a4b11e079a7a2205df647b0b2ea77ed055d0))
* add cp-update workflow, bump action pins ([#868](https://github.com/grafana/traces-drilldown/issues/868)) ([78888f9](https://github.com/grafana/traces-drilldown/commit/78888f9059071aa7ae75463ee9e15380ceb728ab))
* add warnOnConflicts to i18next config ([#803](https://github.com/grafana/traces-drilldown/issues/803)) ([2788a81](https://github.com/grafana/traces-drilldown/commit/2788a81003374dc5bfd6387338e8f6a0bbe42210))
* **ci:** bump create-plugin-update to v2.0.3 ([#876](https://github.com/grafana/traces-drilldown/issues/876)) ([96ea43c](https://github.com/grafana/traces-drilldown/commit/96ea43c392d2afcbfabaaa5937af405b1039e441))
* **ci:** pass correct node version to Create Plugin Update ([#874](https://github.com/grafana/traces-drilldown/issues/874)) ([06aed90](https://github.com/grafana/traces-drilldown/commit/06aed9019c95d08dabdc4ab5234e8b4fae7124f5))
* **colors:** centralise metric colors and clean up overrides ([#836](https://github.com/grafana/traces-drilldown/issues/836)) ([9a4d455](https://github.com/grafana/traces-drilldown/commit/9a4d4555ffa23a802622606f7cccd4af61d08c73))
* **deps:** pin dependencies ([#808](https://github.com/grafana/traces-drilldown/issues/808)) ([e7866f8](https://github.com/grafana/traces-drilldown/commit/e7866f8e397470235f63eef39a4806e778294410))
* **deps:** update ghcr.io/grafana/xk6-client-tracing:latest docker digest to 94c45fd ([#809](https://github.com/grafana/traces-drilldown/issues/809)) ([a069efa](https://github.com/grafana/traces-drilldown/commit/a069efa3f40e79314a28b7dfab295eea6a1a228e))
* **deps:** update rabbitmq:management docker digest to 4e628d3 ([#832](https://github.com/grafana/traces-drilldown/issues/832)) ([5d1221f](https://github.com/grafana/traces-drilldown/commit/5d1221f5b26fa15d09c1ace99ba04d85e2bc4205))
* **deps:** update rabbitmq:management docker digest to 76412b1 ([#810](https://github.com/grafana/traces-drilldown/issues/810)) ([755e1eb](https://github.com/grafana/traces-drilldown/commit/755e1eb0dca8c22b3a926154ed1d5acd90b91e19))
* **e2e:** introduce proper tracesExplore fixture ([#855](https://github.com/grafana/traces-drilldown/issues/855)) ([0b8a8ee](https://github.com/grafana/traces-drilldown/commit/0b8a8ee79c9b1027986ae37cc3e4c93c4353b91a))
* **header:** use ToolbarButton for the plugin info button ([#824](https://github.com/grafana/traces-drilldown/issues/824)) ([efa4dc5](https://github.com/grafana/traces-drilldown/commit/efa4dc5e91289775e94f59c5e49f0527aef9d84f))
* Remove homepage ([#789](https://github.com/grafana/traces-drilldown/issues/789)) ([f27321f](https://github.com/grafana/traces-drilldown/commit/f27321f79835cd632aaf853df9c47d300a70089c))
* remove Inisights timeline widget ([#843](https://github.com/grafana/traces-drilldown/issues/843)) ([59ffbea](https://github.com/grafana/traces-drilldown/commit/59ffbeadf62323b14255be40e2628e4f28179138))
* Remove unused dependencies ([#830](https://github.com/grafana/traces-drilldown/issues/830)) ([d445639](https://github.com/grafana/traces-drilldown/commit/d4456391e7da4a67f794bcccf08442bf34478094))
* Update brace expansion ([#829](https://github.com/grafana/traces-drilldown/issues/829)) ([9ac3037](https://github.com/grafana/traces-drilldown/commit/9ac30374836121214d114525afd177443c226fb1))
* update dependencies ([#838](https://github.com/grafana/traces-drilldown/issues/838)) ([36055b4](https://github.com/grafana/traces-drilldown/commit/36055b4d9ca7171dffad181f11c8e80a3f5efc59))
* Wrap RED toggles in small screen ([#805](https://github.com/grafana/traces-drilldown/issues/805)) ([a2a3226](https://github.com/grafana/traces-drilldown/commit/a2a32269218574f4b3ec647493da54eb7cf786ca))

## [2.1.0](https://github.com/grafana/traces-drilldown/compare/v2.0.4...v2.1.0) (2026-06-30)

### 🎉 Features

- Exceptions tab grouping ([#756](https://github.com/grafana/traces-drilldown/issues/756)) ([c119dab](https://github.com/grafana/traces-drilldown/commit/c119dab0085c457bbfc89823fbc5a72fb84b5fa2))

### 🐛 Bug Fixes

- **deps:** bump dompurify override to ^3.4.11 for CVE remediation ([#792](https://github.com/grafana/traces-drilldown/issues/792)) ([fb1005d](https://github.com/grafana/traces-drilldown/commit/fb1005d5c6fec6da5423daeeb98fbe5d9ca47c33))

### 🤖 Continuous Integrations

- **release-please:** add release please ([#790](https://github.com/grafana/traces-drilldown/issues/790)) ([acd2986](https://github.com/grafana/traces-drilldown/commit/acd2986b8af197196ec2abd20c0daeecab90a164))

### 🧹 Chore

- **ci/cd:** update to 10.1.0 ([#795](https://github.com/grafana/traces-drilldown/issues/795)) ([227255d](https://github.com/grafana/traces-drilldown/commit/227255dfadeb22484a096dbf36693a816d37839a))
- **ci:** Update release workflows ([#806](https://github.com/grafana/traces-drilldown/issues/806)) ([8e02d22](https://github.com/grafana/traces-drilldown/commit/8e02d22b23bc817adf66bc62e953cfd609011fd4))
- Create new plugin info menu ([#757](https://github.com/grafana/traces-drilldown/issues/757)) ([0535132](https://github.com/grafana/traces-drilldown/commit/05351329e7b64b749bfbe8fec2f7e2859fbb9ac5))
- **deps:** bump @openfeature/ofrep-web-provider from 0.3.5 to 0.4.1 ([#776](https://github.com/grafana/traces-drilldown/issues/776)) ([589825e](https://github.com/grafana/traces-drilldown/commit/589825e315ba3118d5aa4a9afeb5ce05c5289446))
- **deps:** update grafana/tempo:latest docker digest to 1ce31d6 ([#767](https://github.com/grafana/traces-drilldown/issues/767)) ([d536388](https://github.com/grafana/traces-drilldown/commit/d53638819dc08da634bfc5da4de92d762c8c881a))
- **deps:** update rabbitmq:management docker digest to f2aa009 ([#769](https://github.com/grafana/traces-drilldown/issues/769)) ([fbcef1a](https://github.com/grafana/traces-drilldown/commit/fbcef1a327e59fb89074e8bea3be58e34747f0c4))
- Pin node version in bundle-types ([#778](https://github.com/grafana/traces-drilldown/issues/778)) ([80867c7](https://github.com/grafana/traces-drilldown/commit/80867c739f1a38811d7e3a532141da5501f565a4))
- Remove publish-technical-documentation workflows ([#791](https://github.com/grafana/traces-drilldown/issues/791)) ([6eb1c08](https://github.com/grafana/traces-drilldown/commit/6eb1c08c62f6dd055ae9b2aba2c1e6012fd2c1ce))
- Update Grafana packages to 12.4.3 ([#749](https://github.com/grafana/traces-drilldown/issues/749)) ([4ce0ad9](https://github.com/grafana/traces-drilldown/commit/4ce0ad920f5a433a0a2cce68f76cfbcc7ff04c2a))
- Update packages ([#786](https://github.com/grafana/traces-drilldown/issues/786)) ([e415046](https://github.com/grafana/traces-drilldown/commit/e4150463f1523788e165a9fa1690aab220614059))
- Workflows update ([#764](https://github.com/grafana/traces-drilldown/issues/764)) ([f02765b](https://github.com/grafana/traces-drilldown/commit/f02765bd2b265df9a0dc06e44d33d63298a80c5c))

## 2.0.4

##### Chores

- Update ci-cd-workflows (#762) (d5f4fdcd)
- update Saved queries texts (#773) (cef85d98)
- Harden package use and workspace environment (#761) (bb50beee)
- Improve e2e testing (#755) (8426e7a8)
- **deps:**
  - update dependency @playwright/test to v1.59.1 (#704) (6c6357d8)
  - lock file maintenance (#711) (e18c0a12)
  - bump fast-uri from 3.1.0 to 3.1.2 (#751) (1794aa09)
  - pin dependencies (#741) (a000d785)
  - update grafana/plugin-actions digest to 016148f (#742) (04322201)

##### New Features

- Support add to dashboard (#746) (640fc4b2)
- Enhance Embedded Traces Drilldown (#744) (6cf5e6d0)
- Support create alert (#747) (cf4d73a6)

##### Bug Fixes

- update Crowdin workflows to use fromJSON secrets output (#775) (e2170753)
- syncing of y axis (#754) (2c6a21a9)

##### Other Changes

- Download translations from Crowdin (#732) (d46cc150)

## 2.0.3

##### Build System / Dependencies

- add pull request template file (#737) (c6e9b66b)
- migrate to pnpm (#722) (c9c2ed25)

##### Chores

- fix @tootallnate/once CVE-2026-3449 via pnpm override (#736) (3f5dbaff)
- fix CVE warnings (#733) (8f3fd8ee)
- Fix flaky test (#724) (779f1509)
- Use OpenFeature for all feature flags (#713) (11958ffe)
- bump Node.js requirement to 22 (#721) (8e7f11d9)
- **i18n:**
  - add Crowdin GitHub Actions workflows (#726) (b6afa0c7)
  - add ESLint rules and translate all user-facing strings (#725) (7f5d5c0e)
  - add @grafana/i18n infrastructure (#718) (5cc3fe48)

##### New Features

- add Knowledge Graph insights annotations to timeseries (#685) (6e10303b)

##### Bug Fixes

- **ci:** consolidate CI/CD into single workflow to fix deploy race condition (#739) (deab60e0)
- ensure AttributesSidebar displays correctly on smaller screens (#728) (7fd6a4ea)
- add webpack alias for `@grafana/i18n` to prevent pnpm module duplication (#735) (50273acb)
- gate deploy on CI success via `workflow_run` (#734) (e8426e3b)
- Escape filters with newlines etc (#723) (ee3778b7)
- **i18n:** use correct i18next-cli binary and config format (#730) (21fde20d)

## 2.0.2

##### Chores

- Add refresh control to embedded header (#716) (510b360b)
- **deps:**
  - bump protocol-buffers-schema from 3.6.0 to 3.6.1 (#717) (b07a4926)
  - bump protobufjs from 7.5.4 to 7.5.5 (#719) (96ce8403)

## 2.0.1

##### Build System / Dependencies

- add support for mise package manager (#684) (53ede010)

##### Chores

- **deps:**
  - update dependency dompurify to v3.4.0 [security] (#715) (3296adb8)
  - update dependency knip to v5.88.1 (#706) (2536ab60)
  - update dependency @types/node to v22.19.15 (#705) (47eacfa9)
  - update dependency lodash to v4.18.1 [security] (#707) (5f7b8089)
  - update dependency sass-loader to v16.0.7 (#699) (3abf9f9a)
  - update dependency nwsapi to v2.2.23 (#698) (0b73206c)
  - update dependency semver to v7.7.4 (#700) (c392be0a)
  - update swc monorepo (#701) (f7ade26d)
  - update dependency @types/lodash to v4.17.24 (#695) (865c175f)
  - update dependency css-loader to v7.1.4 (#696) (937d0b6a)
  - update dependency eslint-plugin-jsdoc to v62.8.1 (#697) (62e3f515)
  - update rabbitmq:management docker digest to 23fe4f2 (#694) (baa8d266)
  - update grafana/tempo:latest docker digest to 112d818 (#693) (99d2c503)
  - pin dependencies (#660) (79e5589c)
  - lock file maintenance (#652) (fc21531c)
  - update grafana/tempo:latest docker digest to 5aa154f (#663) (c8bf14cc)
  - update grafana/intro-to-mltp:mythical-beasts-recorder-latest docker digest to 82cd149 (#662) (c83d2803)
- Remove unused dependencies (#675) (88e7ff7b)
- **eslint:** migrate to ESLint 9 flat config (#681) (c7eed48c)

##### Documentation Changes

- Update for Include/Exclude, Adaptive Traces tab, and time seeker (#709) (aea3d093)
- Update for save queries (#688) (e59eb9b5)

##### New Features

- Time range seeker (#611) (eb283c9d)
- Support include / exclude for panels (#624) (5edbe889)

##### Bug Fixes

- upgrade `terser-webpack-plugin` to resolve CVE (#714) (bfe4c44d)
- Fix issue with logsDrilldownExtension.fn (#708) (d2264fde)
- add packages to resolutions in package.json (#683) (8f24f6b0)
- update levignore to pass grafana runtime compatibility check (#682) (5c097dff)
- **deps:** update resolutions to fix `yarn audit` vulnerabilities (#690) (ca57dd08)

## 2.0.0

##### Chores

- **deps:**
  - fix all dependency vulnerabilities (minimatch, ajv, @tootallnate/once) (#674) (d9168e50)
  - bump undici from 7.18.2 to 7.24.4 (#669) (2f771b89)
- Fix release action (#672) (f5326ea7)

##### Documentation Changes

- Update Traces Drilldown doc and screenshots (#670) (f655b157)

##### New Features

- Add AGENTS.md and surrounding files (#671) (ea7313bf)
- Support Saved Queries (#653) (1ad5ea70)

## 1.4.1

## 1.4.0

##### Chores

- React 19 upgrade (#666) (e9db5d4f)

## 1.3.3

##### Chores

- Resolve react-router (#665) (23f24805)
- Remove spellcheck (#648) (03e5068c)
- Update brace expansion (#644) (3efce86e)
- **deps:**
  - bump qs from 6.14.1 to 6.14.2 (#651) (90247275)
  - update actions/checkout digest to 34e1148 (#636) (3564c51d)
  - update grafana/grafana-enterprise:latest docker digest to 9dedb4a (#637) (26e31535)
  - update grafana/intro-to-mltp:mythical-beasts-recorder-latest docker digest to 1420cd8 (#638) (4867cbde)
  - pin dependency @testing-library/react to 16.3.1 (#635) (0ee83dc4)
- **deps-dev:** bump webpack from 5.101.0 to 5.104.1 (#647) (bcd785df)

##### New Features

- Hide baseline only panels in the comparison tab (#664) (56a7e3eb)
- Enhanced exceptions tab (#627) (733eec3d)
- Send filters to EntityAssertionsWidget (#626) (057ddf2e)

##### Bug Fixes

- resolves the addition of extra pipelines in trace explorer (#650) (24f820d9)

## 1.3.2

##### Chores

- Upgrade lodash (#643) (433559b)

## 1.3.1

##### Chores

- Upgrade react-router (#621) (eec1df9e)

##### Bug Fixes

- Check if usePluginFunctions is available (#616) (99112e44)

## 1.3.0

##### Chores

- **deps:**
  - update dependency @babel/core to v7.28.5 (#577) (3dfd3cd5)
  - update swc monorepo (#580) (8f14d360)
  - update grafana/tempo:latest docker digest to 6d4f1f3 (#599) (8f747508)
- Update grafana to 12.3.0 (#609) (deb155f2)
- **config:** migrate config renovate.json (#607) (aee65df3)

##### Continuous Integration

- Update workflow permissions (#623) (0269bfc5)

##### Documentation Changes

- Minor updates to docs (#608) (af917d5d)

##### New Features

- Show favorites first in the attribute sidebar (#625) (975e40c6)
- Exceptions Tab v2 (#619) (7ee82314)
- Adaptive Traces Integration (#614) (c3c77e68)
- **links:** grafana assistant traces drilldown full query navigation (#541) (64e42e8e)

## 1.2.1

##### Chores

- Add Renovate rules (#606) (d836c42a)
- **deps:**
  - update dependency nwsapi to v2.2.22 (#572) (07865f22)
  - pin dependencies (#569) (f3353005)

##### Documentation Changes

- Exception tab (#585) (364fe32e)
- Doc updates for 554, 558, and 555 (#564) (68d41f9c)

##### New Features

- Mini embeddable Traces Drilldown (#592) (7aecc60e)
- Find single span errors and high latency on the root cause tab (#594) (db46387a)
- Link to Logs Drilldown instead of Explore (#563) (6ea96dd3)

## 1.2.0

##### Chores

- add annotation topic to annotation frame (#560) (e9856325)

##### New Features

- Attributes sidebar (#558) (7ed0f3c8)
- View trace by ID input (#555) (6a8d0cfe)
- Percentiles variable for duration breakdown (#554) (69e3ab05)

## 1.1.4

##### Chores

- Support quoted numeric strings (#552) (c9120937)
- Update create-plugin (#539) (b540db0e)
- updates readme to reflect GA status. (#540) (4c928873)

##### New Features

- Integrate Insights Timeline widget (#543) (8853aa3a)

##### Performance Improvements

- Use new TraceQL sampling hint for RED panels (#547) (b68d6c64)

## 1.1.3

##### Chores

- Exceptions tab improvements (#535) (7cf574e6)
- Update Grafana packages (#511) (b89ef3cb)

##### New Features

- Trace exploration improvements (#537) (a8704e8d)
- Exceptions tab (#509) (c259a96f)

##### Bug Fixes

- Fix date formatting when rounded (#529) (3593aaa7)
- Fix duplicate title and close button in drawer (#507) (6b4527be)

## 1.1.2

##### Chores

- changing input props for exposed component (#462) (0cf77202)
- isolate types imports for exposed component (#460) (fdb54e47)
- remove extension link from logs drilldown (#421) (9a8efe9e)
- update bundle-types.yml (#347) (7403a7ec)

##### Continuous Integration

- Add conventional commits workflow and improve release (#506) (81897aa4)

##### New Features

- open in explore traces button (#335) (d7d91db3)
- **explorations:** rename to `investigations` (#340) (651373d2)

##### Bug Fixes

- **500:** Use db.system.name instead of db.name attribute for the "Database calls" filter (#501) (06b298d4)
- **PanelMenu:** use `firstValueFrom()` instead of `lastValueFrom()` (#399) (e343d6a9)
- **open in drilldown button:** update tempo matcher type (#376) (78aceb98)

##### Other Changes

- create a new history item when a filter is added from the breakdown (#431) (edb3f1af)
- Do not show an empty state while streaming is still in progress (#426) (b877d479)
- update error panel y-axis labels (#424) (6236467b)
- Add "Go Queryless" hook (#404) (18319c97)
- Make extensions compatible with different Grafana versions (#395) (b045de36)

## [1.1.0](https://github.com/grafana/traces-drilldown/compare/v1.0.0...v1.1.0) (2025-06-27)

- Default to all spans when pressing Open in Traces Drilldown button ([#443](https://github.com/grafana/traces-drilldown/pull/443))
- Fix broken links in docs ([#447](https://github.com/grafana/traces-drilldown/pull/447))
- Fix zizmor detected template-injection issues ([#450](https://github.com/grafana/traces-drilldown/pull/450))
- Style error panels according to metric ([#449](https://github.com/grafana/traces-drilldown/pull/449))
- Work around ref URIs bug ([#457](https://github.com/grafana/traces-drilldown/pull/457))
- New exposed component to embed the trace exploration scene ([#407](https://github.com/grafana/traces-drilldown/pull/407))
- Fix Zizmor persist credentials issues ([#456](https://github.com/grafana/traces-drilldown/pull/456))
- Fix exposing types ([#459](https://github.com/grafana/traces-drilldown/pull/459))
- chore: isolate types imports for exposed component ([#460](https://github.com/grafana/traces-drilldown/pull/460))
- chore: changing input props for exposed component ([#462](https://github.com/grafana/traces-drilldown/pull/462))
- Embedded mode improvements ([#466](https://github.com/grafana/traces-drilldown/pull/466))
- Bring back all primary signals ([#472](https://github.com/grafana/traces-drilldown/pull/472))
- Upgrade packages ([#476](https://github.com/grafana/traces-drilldown/pull/476))
- Update policy token to use env variable from Vault ([#473](https://github.com/grafana/traces-drilldown/pull/473))
- Embedded mode improvements ([#477](https://github.com/grafana/traces-drilldown/pull/477))
- UPreserve asserts context via embedded assertions widget component ([#464](https://github.com/grafana/traces-drilldown/pull/464))
- Fix Zizmor issues ([#483](https://github.com/grafana/traces-drilldown/pull/483))
- Type string booleans as booleans unless user has put them in quotes ([#482](https://github.com/grafana/traces-drilldown/pull/482))
- Embedded mode fixes + improvements ([#484](https://github.com/grafana/traces-drilldown/pull/484))
- Explain selection vs baseline when 'Span rate' metric is chosen ([#487](https://github.com/grafana/traces-drilldown/pull/487))
- Update @grafana/scenes to 6.23.0 ([#488](https://github.com/grafana/traces-drilldown/pull/488))
- Add namespace to embedded app ([#489](https://github.com/grafana/traces-drilldown/pull/489))

## [1.0.0](https://github.com/grafana/traces-drilldown/compare/v0.2.9...v1.0.0) (2025-04-24)

- Breakdown: Do not show an empty state while streaming is still in progress. ([#426](https://github.com/grafana/traces-drilldown/pull/426))
- Add support for contextualised trace list table. ([#409](https://github.com/grafana/traces-drilldown/pull/409))
- Move version to menu and remove preview badge. ([#429](https://github.com/grafana/traces-drilldown/pull/429))
- Add fix to show empty state in the trace list. ([#430](https://github.com/grafana/traces-drilldown/pull/430))
- Fix to normalize comparison data when total fields are missing or invalid. ([#435](https://github.com/grafana/traces-drilldown/pull/435))
- Breakdown: create a new history item when a filter is added from the breakdown. ([#431](https://github.com/grafana/traces-drilldown/pull/431))

## [0.2.9](https://github.com/grafana/traces-drilldown/compare/v0.2.8...v0.2.9) (2025-04-15)

- Remove exemplars from heatmap. ([#398](https://github.com/grafana/traces-drilldown/pull/398))
- Filter out redundant attributes. ([#397](https://github.com/grafana/traces-drilldown/pull/397))
- Show warning if datasource is not configured with TraceQL metrics. ([#400](https://github.com/grafana/traces-drilldown/pull/400))
- Ensure Y-axis label matches the data for RED metrics. ([#401](https://github.com/grafana/traces-drilldown/pull/401))
- Explore: Add "Go Queryless" hook. ([#404](https://github.com/grafana/traces-drilldown/pull/404))
- Fix issue with container height. ([#422](https://github.com/grafana/traces-drilldown/pull/422))
- Use events to open traces. ([#410](https://github.com/grafana/traces-drilldown/pull/410))
- chore: remove extension link from logs drilldown. ([#421](https://github.com/grafana/traces-drilldown/pull/421))
- Fix structure tab flickering. ([#394](https://github.com/grafana/traces-drilldown/pull/394))
- Support typed query generation. ([#423](https://github.com/grafana/traces-drilldown/pull/423))
- RED Panels: update error panel y-axis labels. ([#424](https://github.com/grafana/traces-drilldown/pull/424))
- Rename plugin extension link from Explore to Drilldown. ([#425](https://github.com/grafana/traces-drilldown/pull/425))
- Add support for adding a trace to investigations. ([#408](https://github.com/grafana/traces-drilldown/pull/408))

## [0.2.6](https://github.com/grafana/traces-drilldown/compare/v0.2.4...v0.2.6) (2025-03-12)

### Enhancements

- Support for add to investigation. ([#320](https://github.com/grafana/traces-drilldown/pull/320))
- Support for metrics streaming. ([#312](https://github.com/grafana/traces-drilldown/pull/312))
- Rename plugin to Grafana Traces Drilldown. ([#329](https://github.com/grafana/traces-drilldown/pull/329))
- Add back and forward support for app actions. ([#294](https://github.com/grafana/traces-drilldown/pull/294))
- Exposes a component which takes properties and creates a LinkButton with a href to navigate to the Traces Drilldown from outside. ([#335](https://github.com/grafana/traces-drilldown/pull/335))
- Select custom columns in trace list. ([#342](https://github.com/grafana/traces-drilldown/pull/342))

## [0.2.3](https://github.com/grafana/explore-traces/compare/v0.2.2...v0.2.3) (2025-02-06)

### Enhancements

- **Open trace in drawer:** The traces now open in a drawer which should improve the experience of analysing the details of a trace. ([#325](https://github.com/grafana/explore-traces/pull/325))

### Bug Fixes

- Fixes crash on main metric panel ([#317](https://github.com/grafana/explore-traces/pull/317))

## [0.2.2](https://github.com/grafana/explore-traces/compare/v0.2.0...v0.2.2) (2025-01-13)

### Enhancements

- **Custom values in filters bar:** The filters bar now allows custom values which can be used to build regular expressions or input values missing from the dropdown options. ([#288](https://github.com/grafana/explore-traces/pull/252))

## [0.2.0](https://github.com/grafana/explore-traces/compare/v0.1.3...v0.2.0) (2025-01-10)

### Features

- **Support for exemplars:** Quickly jump to the relevant data points or logs for deeper troubleshooting with newly added support for exemplars, directly on your metrics graph. By clicking on a point of interest on the graph—like a spike or anomaly—you can quickly jump to the relevant traces for deeper troubleshooting and dramatically reduce the time it takes to root cause an issue. ([#278](https://github.com/grafana/explore-traces/pull/278)) Requires Grafana >= 11.5.0
- **Open traces in Explore:** When viewing trace spans, now you can easily open the full trace in Explore. This provides a streamlined way to pivot between trace analysis and the broader Grafana Explore experience without losing context. ([#267](https://github.com/grafana/explore-traces/pull/267))

### Enhancements

- **Trace breakdown adjusts better to smaller screens:** The **Breakdown** tab now automatically adjusts its attribute selector display based on available screen width, improving usability on smaller viewports. ([#267](https://github.com/grafana/explore-traces/pull/267))
- **Search is now case-insensitive:** Search in the **Breakdown** and **Comparison** tabs now ignores capitalization, ensuring you see all matching results. ([#252](https://github.com/grafana/explore-traces/pull/252))
- **Performance boost and reduced bundle size**: Code-splitting and lazy loading for faster loading times. Only the modules you need are fetched on demand, cutting down on initial JavaScript payload and improving app performance. ([#275](https://github.com/grafana/explore-traces/pull/275))
- **Various fixes and improvements:** Fixed loading and empty states. Fixed broken documentation link. Refined styles above filters for a more polished look. Added descriptive text to the Span List tab for added clarity. Enhanced tooltip design for RED metrics. Standardized error messages and titles, plus added helpful hints when an empty state appears. ([#263](https://github.com/grafana/explore-traces/pull/263))

## 0.1.2

Release public preview version.
