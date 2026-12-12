cat story_base.js helpers_ck.js story_lam.js > story.js
python3 -c "import json;print('window.TL='+json.dumps(json.load(open('timeline.json')),ensure_ascii=False)+';')" > tl.js
