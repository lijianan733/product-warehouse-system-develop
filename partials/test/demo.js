function expression() {
    function isContained(aa, bb) {
        var flag = false;
        if (typeof (bb) == "string" && /^[d,/]+$/.test(bb)) {
            bb = bb.split(",")
        }
        if (aa == null || aa == undefined || aa == "") {
            return false
        }
        if (bb == null || bb == undefined || bb == "") {
            return false
        }
        ;
        if (typeof bb == "string" || typeof bb == "number" || typeof bb == "boolean") {
            bb = [bb]
        }
        if (Array.isArray(bb) == false && typeof bb != "string") {
            bb = Java.from(bb)
        }
        for (var i = 0; i < bb.length; i++) {
            for (var j = 0; j < aa.length; j++) {
                if (aa[j] == bb[i]) {
                    flag = true;
                    break
                }
            }
            if (flag == false) {
                return flag
            }
        }
        return flag
    };
    var a;
    if (currentAttributes["code"] === "Custom_box_effect_card") {
        var W = 2 * attrs["productHeight"] + 8 * 1.3 + 90 + 37.1;
        var H = 2 * attrs["productHeight"] + 8 * 1.3 + 65 + 37.1;
        this.getOpenSizeNum = function (H, W) {
            var n1 = Math.floor(706.2 / H) * Math.floor(477.3 / W);
            var n2 = Math.floor(706.2 / W) * Math.floor(477.3 / H);
            return Math.max(n1, n2)
        };
        var openNum = getOpenSizeNum(H, W);
        if (openNum > 0) {
            return {
                "operator": "&",
                "children": [{"optionValues": ["Full color print", "Gold foil stamping", "Silver foil stamping", "Gold foil(full cover)", "Silver foil(full cover)", "Holographic foil(full cover)"]}]
            }
        } else {
            return {
                "operator": "&",
                "children": [{"optionValues": ["Full color print", "Gold foil stamping", "Silver foil stamping"]}]
            }
        }
    }
    if (currentAttributes["code"] === "productHeight") {
        if (isContained(["Gold foil(full cover)", "Silver foil(full cover)", "Holographic foil(full cover)"], attrs["Custom_box_effect_card"])) {
            return {"operator": "&", "children": [{"min": "0", "max": "182.4", "leftOpen": true, "rightOpen": false}]}
        } else {
            return {"operator": "&", "children": [{"min": "0", "max": "261", "leftOpen": true, "rightOpen": false}]}
        }
    }
}
