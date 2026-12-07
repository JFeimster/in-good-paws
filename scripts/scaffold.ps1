$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$properties = @('portal','house-of-boxer','memento-canis','goodest-company','neighborhood-hound','barkhaus','slobber-society','leash-library','good-dog-gazette','pack-ops')
$themes = @('noble-beasts','canine-riot','memento-canis','pack-collective','evergreen-estate','good-dog-gazette','pack-field-notes','velvet-leash-society','canine-almanac','barkhaus','paws-and-provisions','leash-library','canine-cosmos','neighborhood-hound','dogfather-files','urban-pack','road-dog-chronicles','pack-ops','canine-carnival','goodest-company')
$dirs = @('registries','schemas','scripts','docs','tests','dist','shared/data','shared/utilities','design-concepts/originals','design-concepts/revisions')
foreach ($p in $properties) { foreach ($sub in @('','pages','dogs','variations','experiences','components','templates','css','js')) { $dirs += "apps/$p/$sub" } }
foreach ($t in $themes) { $dirs += "themes/$t" }
foreach ($c in @('navigation','dog-profiles','editorial','galleries','timelines','memorials','collections','search','ecosystem-switcher')) { $dirs += "shared/components/$c" }
foreach ($a in @('dogs','photography','videos','editorial','memorials','branding','icons','fonts','textures')) { $dirs += "shared/assets/$a" }
foreach ($dir in $dirs) { $target = Join-Path $root $dir; if (Test-Path -LiteralPath $target) { Write-Host "Preserved $dir" } else { New-Item -ItemType Directory -Path $target -Force | Out-Null; Write-Host "Created $dir" } }
Write-Host 'Existing files are preserved; this script creates directories only.'
