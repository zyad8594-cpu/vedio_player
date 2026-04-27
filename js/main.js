



class methods
{
    static _input(attr = {id: ''}) {
        let ret = document.getElementsByTagName('input').item(0); ret = null;
        ret = document.getElementById(attr.id);
        return ret;
    }

    static _video(attr = {id: ''}) {
        let ret = document.getElementsByTagName('video').item(0); ret = null;
        ret = document.getElementById(attr.id);
        return ret;
    }

    static _p(attr = {id: ''}) {
        let ret = document.getElementsByTagName('p').item(0); ret = null;
        ret = document.getElementById(attr.id);
        return ret;
    }

    static _div(attr = {id: ''})
    {
        var ret = document.getElementsByTagName('div').item(0); ret = null;
        ret = document.getElementById(attr.id);
        return ret;
    }

    static _button(attr = {id: ''}) {
        let ret = document.getElementsByTagName('button').item(0); ret = null;
        ret = document.getElementById(attr.id);
        return ret;
    }
}

class currIndex{
    static _index = -1;
    static set(index = 0)
    {
        currIndex._index = index;
        return currIndex;
    }

    static get get(){return currIndex._index; }

    static inc(_inc = 1)
    {
        currIndex._index += _inc;
        return currIndex;
    }

    static incA(_inc = 1)
    {
        currIndex._index += _inc;
        return App;
    }
    
}

class elements
{
    // العناصر الرئيسية
    static _fileInput = methods._input({id: 'fileInput'});
    static _uploadBtn = methods._button({id: 'upload-btn'});
    static _fileName = methods._p({id: 'fileName'});
    static _videoPlayer = methods._video({id: 'videoPlayer'});
    static _playBtn = methods._button({id: 'playBtn'});
    static _muteBtn = methods._button({id: 'muteBtn'});
    static _progressBar = methods._div({id: 'progressBar'});
    static _progressContainer = methods._div({id: 'progressContainer'});
    static _timeDisplay = methods._div({id: 'timeDisplay'});
    static _volumeSlider = methods._input({id: 'volumeSlider'});
    static _fullscreenBtn = methods._button({id: 'fullscreenBtn'});
    static _prevBtn = methods._button({id: 'prevBtn'});
    static _nextBtn = methods._button({id: 'nextBtn'});
    static _playlist = methods._div({id: 'playlist'});

    // متغيرات التطبيق
    static _videos = (()=>{
        const ret = [{name: '', url: '', duration: ''}];
        ret.pop();
        return ret;
    })();
    static _currIndex = currIndex;
}


function attr(ele = new HTMLElement(), _attr)
{
    if(typeof(ele) === 'object' && typeof(_attr) === 'object')
    {
        let keys = Object.keys(ele);
        for (const [k, v] of Object.entries(_attr)) {
            
            if(k === 'style' || k === 'css')
            {
                if(keys.includes('style'))
                {
                    if(typeof(v) === 'object') attr(ele.style, v);
                    else ele.style = v;
                }
            }
            else if(keys.includes(k))
            {
                if(typeof(v) === 'object') attr(ele[k], v);
                else ele[k] = v;
            }
        }
    }
    return ele;
}


class App
{
    static attr(ele, attr)
    {
        attr(ele, attr);
        return App;
    }

    static inc(_inc = 1)
    {
        currIndex.inc(_inc);
        return App;
    }

    static set(_index = 0)
    {
        currIndex.set(_index);
        return App;
    }

    static play()
    {
        elements._videoPlayer.play();
        elements._playBtn.textContent = '⏸ ';
        return App;
    }

    static pause()
    {
        elements._playBtn.textContent = '▶';
        elements._videoPlayer.pause();
        return App;
    }

    // تحديث قائمة التشغيل
    static updatePlaylist() {

        elements._playlist.innerHTML = '';
        elements._playlist.append(...elements._videos.map(
            (video, index) => attr(document.createElement('div'), 
            {
                className: `playlist-item${index === currIndex.get ? ' active' : ''}`,
                innerHTML: `
                    <div class="video-thumbnail">🎬</div>
                    <div class="video-title">${video.name}</div>
                    <div class="video-duration">${video.duration}</div>
                `, 
                events: {
                    click: ()=> App.inc().loadVideo().updatePlaylist(),
                },
            })
        ));
        return App;
    }

    // تحديث عرض اسم الملف
    static updateFileNameDisplay() {
        if (elements._videos.length === 0) {
            elements._fileName.textContent = 'لم يتم اختيار أي فيديوهات بعد';
        } else if (elements._videos.length === 1) {
            elements._fileName.textContent = `تم اختيار فيديو واحد: ${elements._videos[0].name}`;
        } else {
            elements._fileName.textContent = `تم اختيار ${elements._videos.length} فيديوهات`;
        }
        return App;
    }

    // تحميل فيديو معين
    static loadVideo(index = currIndex.get) {
        if(index >= 0 && index < elements._videos.length)
        {
            elements._videoPlayer.src = elements._videos[index].url;
            elements._videoPlayer.load();
            // تحديث عنوان الفيديو الحالي
            document.title = `مشغل الفيديو - ${elements._videos[index].name}`;
            return App.updatePlaylist().updateNavigationButtons();
        }
        return App;
    }

    // تحديث أزرار التنقل
    static updateNavigationButtons() {
        elements._prevBtn.disabled = currIndex.get <= 0;
        elements._nextBtn.disabled = currIndex.get >= elements._videos.length - 1;
        return App;
    }

    // تفعيل أدوات التحكم
    static enableControls() {
        elements._playBtn.disabled =  false;
        elements._muteBtn.disabled = false;
        elements._volumeSlider.disabled = false;
        elements._fullscreenBtn.disabled = false;
        return App;
    }

    // تنسيق الوقت
    static formatTime(seconds) {
        if (isNaN(seconds)) return "00:00";
        
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    static IF(cond, func, ...parms){
        if(cond)func(...parms);
        return App;
    }

    static addClick(ele, func, options = undefined)
    {
        ele.addEventListener('click', func, options);
        return App;
    }

    static addChange(ele, func, options = undefined)
    {
        ele.addEventListener('change', func, options);
        return App;
    }

    static addTimeupdate(ele, func, options = undefined)
    {
        ele.addEventListener('timeupdate', func, options);
        return App;
    }

    static addEnded(ele, func, options = undefined)
    {
        ele.addEventListener('ended', func, options);
        return App;
    }
    
    static forEachFileInput(func = (value = new File(), index = 0, array = [])=>{})
    {
        Array.from(elements._fileInput.files).forEach(func);
        return App;
    }

    static maximize()
    {
        if (elements._videoPlayer.requestFullscreen) {
            elements._videoPlayer.requestFullscreen();
        } else if (elements._videoPlayer.webkitRequestFullscreen) {
            elements._videoPlayer.webkitRequestFullscreen();
        } else if (elements._videoPlayer.msRequestFullscreen) {
            elements._videoPlayer.msRequestFullscreen();
        }
    }

    static togglePlayer()
    {
        if(!elements._playBtn.disabled)
        {
            (elements._playBtn.textContent == '▶')? App.play() : App.pause();
        }
    }

    static run()
    {
        
        App.addClick(elements._uploadBtn, ()=>elements._fileInput.click()).
            addChange(elements._fileInput, ()=>(elements._fileInput.files && elements._fileInput.files.length > 0)?
                App.forEachFileInput(file => {
                    if (file.type.startsWith('video/')) {
                        const videoURL = URL.createObjectURL(file);
                        elements._videos.push({
                            name: file.name,
                            url: videoURL,
                            duration: '--:--'
                        });
                    }
                }).
                updatePlaylist().
                updateFileNameDisplay().
                IF(currIndex.get === -1 && elements._videos.length > 0, 
                    ()=>App.set().loadVideo().enableControls()
                ).
                updateNavigationButtons() : undefined
            
            ).
            addClick(elements._playBtn, App.togglePlayer).
            addClick(elements._muteBtn, ()=>{
                elements._videoPlayer.muted = !elements._videoPlayer.muted;
                if(elements._videoPlayer.muted)
                {
                    elements._muteBtn.title = 'إلغاء الكتم';
                    elements._muteBtn.textContent = '🔇';
                }
                else 
                {
                    elements._muteBtn.title = 'كتم';
                    elements._muteBtn.textContent = '🔊';
                }
            }).
            addClick(elements._volumeSlider, ()=>elements._videoPlayer.volume = elements._volumeSlider.value).
            addClick(elements._prevBtn, ()=>(currIndex.get > 0)? App.inc(-1).loadVideo().play() : undefined).
            addClick(elements._nextBtn, ()=>(currIndex.get < elements._videos.length - 1)? App.inc().loadVideo().play() : undefined).
            addTimeupdate(elements._videoPlayer, ()=>{
                elements._progressBar.style.width = `${(elements._videoPlayer.currentTime / elements._videoPlayer.duration) * 100}%`;
                
                const currentTime = App.formatTime(elements._videoPlayer.currentTime);
                const duration = App.formatTime(elements._videoPlayer.duration);
                elements._timeDisplay.textContent = `${currentTime} / ${duration}`;
                
                // تحديث مدة الفيديو في القائمة
                if (
                    elements._videos[currIndex.get] && 
                    elements._videos[currIndex.get].duration === '--:--' && 
                    !isNaN(elements._videoPlayer.duration)
                ) {
                    elements._videos[currIndex.get].duration = App.formatTime(elements._videoPlayer.duration);
                    App.updatePlaylist();
                }
            }).
            addClick(elements._videoPlayer, App.togglePlayer).
            addClick(elements._progressContainer, (e) => {
                const rect = elements._progressContainer.getBoundingClientRect();
                const percent = (rect.width - (e.clientX - rect.left)) / rect.width;
                elements._videoPlayer.currentTime = percent * elements._videoPlayer.duration;
            }).
            addClick(elements._fullscreenBtn,  App.maximize).
            IF(true, ()=>{
                document.addEventListener('keydown', function(e){
                    if(e.key == '');
                })
                elements._videoPlayer.addEventListener('dblclick', App.maximize);
            }).
            addEnded(elements._videoPlayer, () => {
                if (currIndex.get < elements._videos.length - 1) {
                    App.inc().loadVideo().play();
                } else {
                    elements._progressBar.style.width = '0%';
                    elements._timeDisplay.textContent = '00:00 / 00:00';
                }
        });
    }
}

App.run();
