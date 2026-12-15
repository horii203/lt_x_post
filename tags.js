// 主催者ページと視聴者ページで共有するハッシュタグ処理

// 空白・読点・カンマ・# で区切り、重複を除いた配列にする
function parseTags(input) {
  return [...new Set(input.split(/[\s,，、#＃]+/u).filter(Boolean))];
}

// Xのハッシュタグは記号(. - ! など)で途切れ、数字だけのものは無効になる
function isValidTag(tag) {
  return /^[\p{L}\p{M}\p{N}_・〜～゛゜]+$/u.test(tag) && !/^[\p{N}_]+$/u.test(tag);
}

function formatTags(tags) {
  return tags.map((t) => "#" + t).join(" ");
}

// 先頭の改行は、1行目を感想用に空けておくため（カーソル位置はXが決めるので指定できない）
// 末尾の空白は、続けて入力したコメントがタグにくっつくのを防ぐため
function buildPostUrl(tags) {
  return "https://x.com/intent/post?text=" + encodeURIComponent("\n" + formatTags(tags) + " ");
}
