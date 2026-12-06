cat story_base.js story_help.js story_main.js > story.js
python3 -c "import json;print('window.TL='+json.dumps(json.load(open('timeline.json')),ensure_ascii=False)+';')" > tl.js
