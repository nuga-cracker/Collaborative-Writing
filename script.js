document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('relay-form');
    const input = document.getElementById('sentence-input');
    const container = document.getElementById('story-container');
    const charCount = document.getElementById('char-count');

    // 초기 데이터 (실제 서비스 시 DB에서 불러옴)
    let storyData = [
        { id: 1, text: "깊은 밤, 창문 너머로 낯선 불빛이 보였다." }
    ];

    // 초기 화면 렌더링
    const renderStory = () => {
        if (storyData.length === 0) return;
        
        container.innerHTML = storyData
            .map(item => `<p class="animate-fade-in">${item.text}</p>`)
            .join('');
        
        // 새 글 작성 시 하단으로 스크롤
        container.scrollTop = container.scrollHeight;
    };

    // 글자수 체크 기능
    input.addEventListener('input', () => {
        const length = input.value.length;
        charCount.textContent = `${length} / 200`;
    });

    // 문장 추가 이벤트
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const text = input.value.trim();
        
        if (!text) {
            alert('문장을 입력해주세요.');
            return;
        }

        // 데이터 추가
        const newEntry = {
            id: Date.now(),
            text: text
        };
        
        storyData.push(newEntry);
        
        // UI 업데이트 및 초기화
        renderStory();
        input.value = '';
        charCount.textContent = '0 / 200';
    });

    // 실행
    renderStory();
});