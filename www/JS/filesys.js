function saveFile() {
    let fileName = tabs[currentTabIndex].name.trim();
    const text = area.value;
    if (!fileName.includes('.')) {
        fileName += ".txt";
    }
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    URL.revokeObjectURL(link.href);
    document.body.removeChild(link);
    saveToLocalStorage();
    log("saveFile: " + fileName);
}

function showModal() {
    const currentName = tabs[currentTabIndex].name;
    let newName = prompt("Введите имя файла:", currentName);
    if (newName !== null && newName.trim() !== "") {
        if (!newName.includes('.')) {
            newName += ".txt";
        }
        tabs[currentTabIndex].name = newName;
        renderTabs();
        saveToLocalStorage();
        saveFile();
    }
}

function triggerLoad() {
    document.getElementById('fileInput').click();
}

function handleFileSelect(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const content = e.target.result;
        tabs.push({
            name: file.name,
            content: content,
            cursorPos: 0,
            folds: []
        });
        currentTabIndex = tabs.length - 1;
        area.value = content;
        renderTabs();
        if (typeof updateEditor === 'function') updateEditor();
        input.value = "";
        log("handleFileSelect: " + file.name);
    };
    reader.readAsText(file);
}

log("filesys.js загружен");