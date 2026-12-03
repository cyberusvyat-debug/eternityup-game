var placeholder = '%luckperms_suffix%'
 
function placeholderCheck() {
    if (placeholder == '') {
        return '&7Нет';
    }
    else {
        return placeholder;
    }
}
 
placeholderCheck()