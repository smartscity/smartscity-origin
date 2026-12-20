"""Generate standard neural narration; send only authored public script text."""
import asyncio
import json
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parents[1]
WORK = Path('/tmp/case3-work')

async def main():
    WORK.mkdir(parents=True, exist_ok=True)
    for lang, voice, rate in [('zh-CN', 'zh-TW-HsiaoChenNeural', '-4%'), ('en', 'en-US-JennyNeural', '-5%')]:
        data = json.loads((ROOT / f'src/i18n/{lang}.json').read_text())['case3']
        for i, scene in enumerate(data['scenes']):
            target = WORK / f'{lang}-{i}.mp3'
            if target.exists():
                continue
            temp = target.with_suffix('.partial.mp3')
            await edge_tts.Communicate(scene['narration'], voice, rate=rate).save(str(temp))
            if temp.stat().st_size < 3000:
                raise RuntimeError('Empty narration')
            temp.replace(target)
            print(f'{lang} scene {i + 1}: ready', flush=True)

asyncio.run(main())
