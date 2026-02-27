if (adminPath.substring(0, 4) != "http") {
    adminPath = location.protocol + '//' + location.host + '/' + adminPath + '/';
}
pathName = location.pathname.split('/')[1];
if (location.pathname.indexOf('stage') > 0) {
    pathName += '/' + location.pathname.split('/')[2];
}

Ext.ux.util = {
    loadingText: 'Loading...'
};
/*
 @param {String} format:The format parameter can be "N", "D", "B", "P".
 If format is null or an empty string (""), "N" is used
 "N":xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
 "D":xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
 "B":{xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx}
 "P":(xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)
 */
Ext.ux.util.newGuid = function (format) {
    var guid = "";
    for (var i = 1; i <= 32; i++) {
        var n = Math.floor(Math.random() * 16.0).toString(16);
        guid += n;
        if ((format === 'D' || format === 'B' || format === 'P') &&
            (i == 8 || i == 12 || i == 16 || i == 20))
            guid += "-";
    }
    if (format === 'B')
        return '{' + grid + '}';
    if (format === 'P')
        return '(' + grid + ')';
    return guid;
};

Ext.ux.util.emptyGuid = '00000000000000000000000000000000';

function autoCreate(store) {
    console.log(store);
}

BASE64 = Ext.ux.util.BASE64 = (function () {
    var keyStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    return {
        encode: function (input) {
            var output = "";
            var chr1, chr2, chr3 = "";
            var enc1, enc2, enc3, enc4 = "";
            var i = 0;

            do {
                chr1 = input.charCodeAt(i++);
                chr2 = input.charCodeAt(i++);
                chr3 = input.charCodeAt(i++);

                enc1 = chr1 >> 2;
                enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
                enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
                enc4 = chr3 & 63;

                if (isNaN(chr2)) {
                    enc3 = enc4 = 64;
                } else if (isNaN(chr3)) {
                    enc4 = 64;
                }

                output = output +
                    keyStr.charAt(enc1) +
                    keyStr.charAt(enc2) +
                    keyStr.charAt(enc3) +
                    keyStr.charAt(enc4);
                chr1 = chr2 = chr3 = "";
                enc1 = enc2 = enc3 = enc4 = "";
            } while (i < input.length);

            return output;
        },

        decode: function (input) {
            var output = "";
            var chr1, chr2, chr3 = "";
            var enc1, enc2, enc3, enc4 = "";
            var i = 0;

            // remove all characters that are not A-Z, a-z, 0-9, +, /, or =
            var base64test = /[^A-Za-z0-9\+\/\=]/g;
            if (base64test.exec(input)) {
                window.alert("There were invalid base64 characters in the input text.\n" +
                    "Valid base64 characters are A-Z, a-z, 0-9, '+', '/',and '='\n" +
                    "Expect errors in decoding.");
            }
            input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");

            do {
                enc1 = keyStr.indexOf(input.charAt(i++));
                enc2 = keyStr.indexOf(input.charAt(i++));
                enc3 = keyStr.indexOf(input.charAt(i++));
                enc4 = keyStr.indexOf(input.charAt(i++));

                chr1 = (enc1 << 2) | (enc2 >> 4);
                chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
                chr3 = ((enc3 & 3) << 6) | enc4;

                output = output + String.fromCharCode(chr1);

                if (enc3 != 64) {
                    output = output + String.fromCharCode(chr2);
                }
                if (enc4 != 64) {
                    output = output + String.fromCharCode(chr3);
                }

                chr1 = chr2 = chr3 = "";
                enc1 = enc2 = enc3 = enc4 = "";

            } while (i < input.length);

            return output;
        }
    };
})();
/**
 * 设置url参数
 * @type {function(*, *, *): string}
 */
JSSetUrlParams = Ext.ux.util.setUrlParams = function (url, queryKey, value) {
    var urlObj = new URL(url);
    var newUrl = urlObj.origin + urlObj.pathname;
    var queryString = urlObj.search.substring(1); // 去掉 ?
    var params = {};
    var pairs = Ext.isEmpty(queryString) ? [] : queryString.split('&');
    pairs.forEach(pair => {
        let [key, value] = pair.split('=');
        params[decodeURIComponent(key)] = decodeURIComponent(value || '');
    });
    if (Ext.isEmpty(value)) {
        delete params[queryKey];
    } else {
        params[queryKey] = value;
    }
    var arr = [];
    for (var i in params) {
        arr.push(`${i}=${params[i]}`);
    }
    if (arr.length > 0) {
        newUrl = newUrl + `?` + arr.join('&');
    }
    return newUrl;
};
/**
 * 不能使用url.requireParams的方法，会将空格和+号混在一起，区分不了
 * @type {function(*, *): string}
 */
JSGetUrlParams = Ext.ux.util.getUrlParams = function (url, queryKey) {
    var urlObj = new URL(url);
    var queryString = urlObj.search.substring(1); // 去掉 ?
    var params = {};
    var pairs = queryString.split('&');
    pairs.forEach(pair => {
        let [key, value] = pair.split('=');
        params[decodeURIComponent(key)] = decodeURIComponent(value || '');
    });
    return pairs[queryKey];
};
/**
 * 检查是否拥有权限
 * @permissions 权限字符串数组
 * @callback 成功回调函数
 */
JSCheckPermission = Ext.ux.util.checkPermission = function (permissions, callback, async) {
    Ext.Ajax.request({
        method: 'POST',
        async: async === 'undefined' ? true : async,
        url: adminPath + 'api/permissions/check',
        params: {
            permissions: permissions
        },
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        success: callback
    });
};
JSSendRequest = Ext.ux.util.sendRequest = function (url, method, async, successCallBack, jsonData) {
    Ext.Ajax.request({
        method: method,
        async: async === 'undefined' ? true : async,
        url: adminPath + url,
        jsonData: jsonData,
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        success: function (res) {
            var responseMessage = Ext.JSON.decode(res.responseText);
            var data = responseMessage.data;
            if (responseMessage.success) {
                if (!Ext.isEmpty(successCallBack)) {
                    successCallBack(data);
                }
            } else {

                Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message);
                return;
            }
        },
        failure: function (resp) {
            var response = Ext.JSON.decode(resp.responseText);
            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            return;
        }
    });
};

JSCreateLinkTemplate = Ext.ux.util.createLinkTemplate = function (tplData) {
    if (tplData.accessControl) {
        if (!permissionMap.get(tplData.operation)) {
            return '';
        }
    }
    var tpl = new Ext.XTemplate('<a href="#" onclick ={function}({params})>{title}</a>');
    tpl.compile();
    return tpl.apply(tplData);
}
JSGetPath = Ext.ux.util.getPath = function () {
    return location.pathname.substring(0, location.pathname.lastIndexOf('/') + 1);
}

JSGetSearch = Ext.ux.util.getSearch = function (id) {
    var url = location.search; //获取url中"?"符后的字串
    var theRequest = new Object();
    if (url.indexOf("?") != -1) {
        var str = url.substr(1);
        strs = str.split("&");
        for (var i = 0; i < strs.length; i++) {
            var p = strs[i].split("=");
            if (id === p[0])
                return p[1];
            theRequest[p[0]] = unescape(p[1]);
        }
    }
    if (Ext.isEmpty(id))
        return theRequest;
};
//rbg颜色转换成16进制颜色
Ext.ux.util.colorHex = function (rgb) {
    var reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
    var that = rgb;
    if (/^(rgb|RGB)/.test(that)) {
        var aColor = that.replace(/(?:\(|\)|rgb|RGB)*/g, "").split(",");
        var strHex = "#";
        for (var i = 0; i < aColor.length; i++) {
            var hex = Number(aColor[i]).toString(16);
            if (hex === "0") {
                hex += hex;
            }
            strHex += hex;
        }
        if (strHex.length !== 7) {
            strHex = that;
        }
        return strHex;
    } else if (reg.test(that)) {
        var aNum = that.replace(/#/, "").split("");
        if (aNum.length === 6) {
            return that;
        } else if (aNum.length === 3) {
            var numHex = "#";
            for (var i = 0; i < aNum.length; i += 1) {
                numHex += (aNum[i] + aNum[i]);
            }
            return numHex;
        }
    } else {
        return that;
    }
}

//16进制转换成rgb颜色
Ext.ux.util.colorRgb = function (color) {
    var reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/,
        sColor = color.toLowerCase();
    if (sColor && reg.test(sColor)) {
        if (sColor.length === 4) {
            var sColorNew = "#";
            for (var i = 1; i < 4; i += 1) {
                sColorNew += sColor.slice(i, i + 1).concat(sColor.slice(i, i + 1));
            }
            sColor = sColorNew;
        }
        var sColorChange = [];
        for (var i = 1; i < 7; i += 2) {
            sColorChange.push(parseInt("0x" + sColor.slice(i, i + 2)));
        }
        return "RGB(" + sColorChange.join(",") + ")";
    } else {
        return sColor;
    }
},
    /**
     *10转16进制
     */
    JSGetHEx = Ext.ux.util.getHEx = function (input) {
        if (Ext.isEmpty(input)) {
            input = 0;
        }
        var allowStr = "0123456789ABCDEF";
        var result = "";
        var first = input / 16;
        first = allowStr.substr(first, 1);
        var second = input % 16;
        second = allowStr.substr(second, 1);
        result = first + second;
        return result;
    }
/**
 * 调用接口获取数据的唯一id
 * @boolean async 是否异步,默认同步，即false
 */
JSGetCommonKey = Ext.ux.util.getCommonKey = function (async, callback) {
    var async = (async ? async : false);
    var key = null;
    try {
        var url = adminPath + 'api/common/keys?size=1';
        JSAjaxRequest(url, 'GET', async, null, false, function (require, success, response) {
            var responseMessage = Ext.JSON.decode(response.responseText);
            if (responseMessage.success) {
                key = responseMessage.data[0];
                if (callback) {
                    callback(key);
                }
            }
        });
    } catch (e) {
        Ext.Msg.alert(i18n.getKey('requestFailed'), e.message || e);
    }
    return key;
}
/* try to call openUrl from the Main Page, if fail call window.open */
JSOpen = Ext.ux.util.open = function (cfg) {
    cfg = cfg || {};
    var id = cfg.id,
        title = cfg.title || Ext.ux.util.loadingText,
        url = cfg.url,
        target = cfg.target || 'tabs',
        refresh = cfg.refresh,
        isCloseAddAttributeVersion = cfg.isCloseAddAttributeVersion,
        origin = window.location.href;
    var invoker = cfg.invoker;
    title = title.replace('<', '(');
    title = title.replace('>', ')');

    /**
     * 添加属性版本的处理
     */
    var addAttributeVersionInfo = function (url) {
        var excludeUrl = ['partials/product/product.html'];//这个集合里面的页面,是不允许有属性版本参数信息的,防止从属性版本跳转到该集合内页面引发错误
        var isInclude = false;//是否在在以上集合内
        var urlObj = new URL(url);
        excludeUrl.map(function (item) {
            if (url.indexOf(item) != -1) {
                isInclude = true;
            }
        });
        if (isInclude == false) {
            var attributeVersionId = (JSGetQueryString('attributeVersionId') || urlObj.searchParams.get('attributeVersionId') || '');
            var productBomConfigId = (JSGetQueryString('productBomConfigId') || urlObj.searchParams.get('productBomConfigId') || '');
            url = JSSetUrlParams(url, 'attributeVersionId', attributeVersionId);
            console.log('JSOpen:attributeVersionId=' + attributeVersionId);
            url = JSSetUrlParams(url, 'productBomConfigId', productBomConfigId);
            console.log('JSOpen:productBomConfigId=' + productBomConfigId);
        }
        return url;
    };
    url = isCloseAddAttributeVersion ? url : addAttributeVersionInfo(url);
    if (target == "tabs" && top.showTab) {
        console.log(url);
        console.log('id', id);
        console.log('title', title);
        return top.showTab(id, title, url, refresh, invoker, origin);
    } else if (target == "win")
        JSOpenWin(cfg);
    else if (target == "dialog") {
        var feature = "menubar=no,toolbar=no,location=no,scrollbars=yes,resizable=yes,status=no,modal=no,center=yes";
        window.open(url, id, feature);
    } else
        window.open(url, target);
}
/**
 * 该方法用于把一般的json格式的数据转换成treestore可以使用的本地数据结构,
 * 3中类型的节点，object,array,map
 *  @type {jsonToTree} 原数据
 *  @rootName 根节点的标识
 */
JSJsonToTree = Ext.ux.util.jsonToTree = function (data, rootName) {
    var root = {
        text: rootName || 'context',
        leaf: false,
        children: [],
        depth: 1,
        id: 'root'

    };
    var createChildNode = function (data, returnRoot) {
        var dealFun = function (i, data) {
            var itemId = JSGetUUID();
            if (Object.prototype.toString.call(data[i]) === '[object Array]') {//数组
                var root = {
                    text: i,
                    leaf: false,
                    type: 'array',
                    children: [],
                    depth: returnRoot.depth + 1,
                    partnerId: returnRoot.id,
                    id: itemId,
                    icon: path + 'ClientLibs/extjs/resources/themes/images/ux/array.gif'
                };
                var newData = {};
                for (var j = 0; j < data[i].length; j++) {
                    newData[j] = data[i][j];
                }
                data[i] = newData;
                returnRoot.children.push(root)
                createChildNode(data[i], root);
            } else if (Object.prototype.toString.call(data[i]) === '[object Object]') {//对象
                var root = {
                    text: i,
                    leaf: false,
                    type: 'object',
                    children: [],
                    depth: returnRoot.depth + 1,
                    partnerId: returnRoot.id,
                    id: itemId,
                    icon: path + 'ClientLibs/extjs/resources/themes/images/ux/object.gif'

                };
                returnRoot.children.push(root)
                createChildNode(data[i], root);
            } else {
                var leaf = {
                    text: i,
                    leaf: true,
                    type: 'map',
                    depth: returnRoot.depth + 1,
                    partnerId: returnRoot.id,
                    id: itemId,
                    value: data[i]
                }
                returnRoot.children.push(leaf)
            }

        };
        if (Ext.isArray(data)) {
            for (var i = 0; i < data.length; i++) {//for in 遍历数组会把添加的方法原型链方法也遍历
                dealFun(i, data);
            }
        } else {
            for (var i in data) {//for in 遍历数组会把添加的方法原型链方法也遍历
                dealFun(i, data);
            }
        }
        return returnRoot;
    }
    return createChildNode(data, root);
}
/**
 * 比较两个对象类型数数据是否内容相同
 * @type {Ext.ux.util.objectValueEqual}
 */
JSObjectValueEqual = Ext.ux.util.objectValueEqual = function (val1, val2) {
    if ((Ext.isObject(val1) && Ext.isObject(val2)) || (Ext.isArray(val1) && Ext.isArray(val2))) {
        var val1PropertyNameArray = Object.getOwnPropertyNames(val1) || [];//获取到对象中所有的属性名的数组
        var val2PropertyNameArray = Object.getOwnPropertyNames(val2) || [];//获取到对象中所有的属性名的数组
        if (val1PropertyNameArray.length != val2PropertyNameArray.length) {
            return false;
        }
        for (var i = 0; i < val1PropertyNameArray.length; i++) {
            var propName = val1PropertyNameArray[i]
            var propA = val1[propName]
            var propB = val2[propName]
            if (propA !== propB) {//不相等
                if ((typeof (propA) === 'object') && (typeof (propB) === 'object')) {
                    if (JSObjectValueEqual(propA, propB)) {
                        //return true
                    } else {
                        console.log(propA, propB)
                        return false
                    }
                } else {
                    console.log(propA);
                    console.log(propB)
                    return false
                }
            } else {//相等
                //return true
            }
        }
        return true;
    } else {
        return val1 == val2;
    }

}

/**
 * 把树中的节点转换成json,
 * 3中类型的节点object,array,map
 */
JSTreeNodeToJson = Ext.ux.util.treeNodeToJson = function (node, json,) {
    json = json || {};
    var childNodes = node.childNodes,//子节点的数组
        length = childNodes.length;
    for (var i = 0; i < length; i++) {
        if (childNodes[i].get('type') == 'array') {
            var supJson = [];
            supJson = JSTreeNodeToJson(childNodes[i], supJson);
            //处理被删除的空数据
            supJson = supJson.filter(item => !Ext.isEmpty(item));
            json[childNodes[i].get('text')] = supJson;
        } else if (childNodes[i].get('type') == 'object') {
            var supJson = {};
            supJson = JSTreeNodeToJson(childNodes[i], supJson);
            json[childNodes[i].get('text')] = supJson;
        } else {
            //不对原数据进行改动
            json[childNodes[i].get('text')] = /*Ext.isEmpty(childNodes[i].get('value')) ? '' : */childNodes[i].get('value')
        }
    }
    return json;
};
/**
 * 遍历这个节点，返回这个节点及子节点的树数据，该数据由record.raw组成
 * Ext.clone必须保证以后的操作不会污染原来的数据
 * @param treeNode
 * @param result
 * @returns {*}
 * @constructor
 */
JSTreeNodeToJsonTree = Ext.ux.util.treeNodeToJsonTree = function (treeNode, result) {
    if (treeNode.hasChildNodes() == false) {//叶子节点,没有子节点
        result = Ext.clone(treeNode.raw);
        delete result.children;
    } else {//非叶子节点
        result.children = result.children || [];
        for (var i = 0; i < treeNode.childNodes.length; i++) {
            var item = treeNode.childNodes[i];
            var data = Ext.clone(item.raw);
            data.children = [];
            result.children.push(JSTreeNodeToJsonTree(item, data));
        }
    }
    return result;
};
/**
 * 替换掉object中指定的key的名称，该操作会遍历替换所有层级中的指定字段名
 * @type {Ext.ux.util.replaceKeyName}
 */
JSReplaceKeyName = Ext.ux.util.replaceKeyName = function (data, oldKeyName, newKeyName) {
    if (Object.prototype.toString.call(data) === '[object Array]') {//数组
        for (var x = 0; x < data.length; x++) {
            JSReplaceKeyName(data[x], oldKeyName, newKeyName);
        }
    } else {
        for (var i in data) {
            if (i == oldKeyName) {
                data[newKeyName] = data[i];
                delete data[i];
                i = newKeyName;
            }
            if (Object.prototype.toString.call(data[i]) === '[object Array]') {//数组
                for (var j = 0; j < data[i].length; j++) {
                    //数组,//对象
                    if ((typeof (data[i][j]) === 'object')) {
                        JSReplaceKeyName(data[i][j], oldKeyName, newKeyName);
                    }
                    //普通数据
                }
            } else if (Object.prototype.toString.call(data[i]) === '[object Object]') {
                JSReplaceKeyName(data[i], oldKeyName, newKeyName);
            } else {

            }
        }
    }
}


/**
 * 变量对象数据中的每个节点，对叶子节点，即基础类型节点进行指定操作
 * fun(data,item)data是数据对象，item是数据对象中的key
 * @type {Ext.ux.util.replaceKeyName}
 */
JSObjectEachItem = Ext.ux.util.objectMap = function (data, fun) {
    if (Object.prototype.toString.call(data) === '[object Array]') {//数组
        for (var x = 0; x < data.length; x++) {
            JSObjectEachItem(data[x], fun);
        }
    } else {
        for (var i in data) {
            if (Object.prototype.toString.call(data[i]) === '[object Array]') {//数组
                for (var j = 0; j < data[i].length; j++) {
                    //数组,//对象
                    if ((typeof (data[i][j]) === 'object')) {
                        JSObjectEachItem(data[i][j], fun);
                    }
                    //普通数据
                }
            } else if (Object.prototype.toString.call(data[i]) === '[object Object]') {
                JSObjectEachItem(data[i], fun);
            } else {
                fun(data, i);
            }
        }
    }
}
/**
 * 清除数据里面的空数据
 */
JSClearNullValue = Ext.ux.util.clearNullValue = function (data) {
    JSObjectEachItem(data, function (data, i) {
        if (data[i] === '' || data[i] === null || data[i] === undefined) {
            delete data[i];
        }
    })
    return data;
}
/**
 * 把通过网络请求得到组成的treePanel，
 * 前提是该树所有节点都已经加载了
 * 提取出该treePanel通过网络请求完整的树形数据
 * @type {function(*): *}
 */
JSTreeToRawData = Ext.ux.util.treeToRawData = function (tree) {
    var rawDataResult = {};
    rawDataResult.children = [];
    var buildTreeData = function (data, node) {
        if (node.isLeaf() == true) {
            data.children.push(node.raw);
        } else {
            var hasChildData = node.raw;
            hasChildData.children = [];
            var childNodes = node.childNodes,
                length = childNodes.length;
            for (var i = 0; i < length; i++) {
                buildTreeData(hasChildData, childNodes[i]);
            }
            data.children.push(hasChildData);
        }
    };
    buildTreeData(rawDataResult, tree.getRootNode());
    return rawDataResult = rawDataResult.children[0];
}
JSOpenWin = Ext.ux.util.openWin = function (cfg) {
    cfg = cfg || {};
    var id = cfg.id || 'default_win',
        title = cfg.title,
        url = cfg.url,
        width = isNaN(parseFloat(cfg.width)) ? -50 : cfg.width,
        height = isNaN(parseFloat(cfg.height)) ? -50 : cfg.height,
        onclose = cfg.onclose,
        modal = cfg.modal ? true : false;
    if (width < 1)
        width = Math.max(Ext.getBody().getWidth() + width, 100);
    if (height < 1)
        height = Math.max(Ext.getBody().getHeight() + height, 100);

    var win = Ext.WindowMgr.get(id);
    if (!win) {
        win = new Ext.Window({
            id: id,
            layout: 'fit',
            iconCls: 'icon_form',
            title: decodeURI(title),
            plain: true,
            closeAction: 'close',
            maximizable: true,
            collapsible: true,
            width: width,
            height: height,
            stateful: false,
            expandOnShow: true,
            modal: modal,
            //html: '<iframe id="p_iframe_' + id + '" src="' + url + '" width="100%" height="100%" frameBorder="0" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>',
            listeners: {
                hide: function (w) {
                    if (onclose) onclose();
                }
            }
        });
    } else {
        win.setTitle(title);
        win.setSize(width, height);
        win.center();
    }
    if (win.url != url || cfg.refresh)
        win.update('<iframe id="p_iframe_' + id + '" src="' + url + '" width="100%" height="100%" frameBorder="0" onload="showOpenNewIframeError()" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>');
    win.url = url;
    win.show();
    return win;
}

Ext.onReady(function () {
    if (!Ext.isIE) {
        Ext.getBody().on('click', function () {
            if (parent.window != window && parent.Ext)
                parent.Ext.menu.MenuMgr.hideAll();
        });
    }
    if (Ext.isIE6 || Ext.isIE7)
        Ext.BLANK_IMAGE_URL = path + 'ClientLibs/extjs/resources/themes/images/shared/icon/empty.gif'
    Ext.tip.QuickTipManager.init();
});

JSPrompt = Ext.ux.util.prompt = function (msg, title, icon) {
    if (msg.length > 2000)
        msg = '<div style="overflow:auto; width:500px; height:400px;">' + msg + '</div>';
    Ext.Msg.alert(title, msg);
}
/* @param {Ext.data.Operation}/{Ext.data.Batch} o */
JSGetMsg = Ext.ux.util.getMsg = function (o) {
    if (Ext.getClassName(o) === 'Ext.data.Batch') {
        var result = ''
        for (e in o.operations) {
            result += JSGetMsg(o.operations[e]);
        }
        return result;
    } else if (Ext.getClassName(o) === 'Ext.data.Operation') {
        if (o.hasException()) {
            var e = o.getError();
            if (Ext.isString(e))
                return e;
            else
                return Ext.encode(e);
        } else
            return o.getResultSet().message;
    }
    return o;
}

JSOpenConfig = Ext.ux.util.openConfig = function (block) {
    JSOpen({
        id: 'sys_viewconfig',
        url: path + 'sys/viewconfig/index.htm?block=' + block,
        refresh: true
    });
}

JSCreateHTMLTable = Ext.ux.util.createHTMLTable = function (items, align, titleWidth) {
    titleWidth && (titleWidth = titleWidth + 'px');
    Ext.isEmpty(align) && (align = 'right');
    return new Ext.XTemplate('<table style="display: inline">',
        '<tpl for=".">',
        '<tr class="x-form-item-input-row">',
        '<td class="x-field-label-cell" style="text-align:' + align + ';min-width:' + titleWidth + '">', '{title}:', '</td>',
        '<td style="white-space:normal;">',
        '<text data-qtip="{tips}">', '{value}', '</text>',
        '</td>',
        '</tr>',
        '</tpl>',
        '</table>').apply(items);
}

/**
 * 增强型HTML表格生成器  JSCreateHTMLTable升级版
 * 支持全局空值行隐藏控制与单个数据项独立配置
 * @param {Array} items - 表格数据项数组
 * @param {String} align - 标题对齐方式，默认'right'
 * @param {String|Number} titleWidth - 标题宽度，支持px单位
 * @param {Boolean} hideEmpty - 全局是否隐藏空值行，默认false
 */
JSCreateHTMLTableV2 = Ext.ux.util.createHTMLTableV2 = function (items, align, titleWidth, hideEmpty) {
    // 参数处理
    titleWidth && (titleWidth = titleWidth + 'px');
    Ext.isEmpty(align) && (align = 'right');
    Ext.isEmpty(hideEmpty) && (hideEmpty = false);

    // 智能过滤逻辑：优先考虑单个配置，其次全局配置
    var filteredItems = Ext.isArray(items) ? items.filter(function (item) {
        var shouldHide = false;

        // 判断逻辑：单个配置优先于全局配置
        if (item.hasOwnProperty('isHideEmpty')) {
            // 单个数据项有独立配置，使用该配置
            shouldHide = (item.isHideEmpty === true && Ext.isEmpty(item.value));
        } else {
            // 使用全局配置
            shouldHide = (hideEmpty === true && Ext.isEmpty(item.value));
        }

        return !shouldHide;
    }) : items;

    // 创建并应用模板（保持原有的自动换行特性）
    return new Ext.XTemplate(
        '<table style="display: inline">',
        '<tpl for=".">',
        '<tr class="x-form-item-input-row">',
        '<td class="x-field-label-cell" style="text-align:' + align + ';min-width:' + titleWidth + '">',
        '{title}:',
        '</td>',
        '<td style="white-space:normal;">',
        '<text data-qtip="{tips}">',
        '{value}',
        '</text>',
        '</td>',
        '</tr>',
        '</tpl>',
        '</table>'
    ).apply(filteredItems);
};

JSCreateProductInfo = Ext.ux.util.createProductInfo = function (items) {
    return new Ext.XTemplate('<table>',
        '<tpl for=".">',
        '<tpl if="name!= \'DIY Configuration\'">',
        '<tr class="x-form-item-input-row">',
        '<td class="x-field-label-cell" style="text-align:right">{name}:</td>',
        '<td class="x-form-item-body x-form-display-field-body" style="white-space:normal;">',
        '<tpl if="imageUrl">',
        '<a style="text-decoration:none;" href="javascript:JSImagePreview(\'{imageUrl}\')">{value}</a>',
        '<tpl else>',
        '{value}',
        '</tpl>',
        '</td>',
        '</tr>',
        '</tpl>',
        '</tpl>',
        '</table>').apply(items);
}

JSCreateMultiHTMLTable = Ext.ux.util.createHTMLTable = function (items) {
    return new Ext.XTemplate('<table>',
        '<tpl for=".">',
        '<tr style="{style}" class="x-form-item-input-row">',
        '<tpl for="items">',
        '<tpl if="title!=\'\'">',
        '<td style="{style}" class="x-field-label-cell" style="text-align:right">', '{title}:', '</td>',
        '</tpl>',
        '<td style="{style}" class="x-form-item-body x-form-display-field-body">', '{value}', '</td>',
        '</tpl>',
        '</tr>',
        '</tpl>',
        '</table>').apply(items);
}

JSCreateHTMLList = Ext.ux.util.createHTMLList = function (items) {
    return new Ext.XTemplate('<table>',
        '<tpl for=".">',
        '<tr>',
        '<td>', '{.}', '</td>',
        '</tr>',
        '</tpl>',
        '</table>').apply(items);
}

JSImagePreview = Ext.ux.util.imagePreview = function (imageUrl) {
    var img = new Image();

    img.onload = function () {
        var me = this;
        if (me.width == 650) {
            var width = me.width;
            var height = me.height;
        } else {
            var multiple = 650 / me.width;
            var width = me.width * multiple;
            var height = me.height * multiple;
        }
        var imageItems = [];
        var image = {
            xtype: 'image',
            src: imageUrl,
            height: height,
            width: width * imageUrl.split(';').length
        };
        imageItems.push(image);
        var window = new Ext.window.Window({
            modal: true,
            autoScroll: true,
            height: 650,
            listeners: {
                maximize: function (win) {
                    var bodyWidth = Ext.getBody().getWidth();
                    var maxImage = image;
                    maxImage.width = bodyWidth;
                    var multiple = bodyWidth / me.width;
                    maxImage.height = me.height * multiple;
                    win.removeAll();
                    win.add(maxImage);
                },
                restore: function (win) {
                    win.removeAll();
                    image.width = 650;
                    var multiple = 650 / me.width;
                    image.height = me.height * multiple;
                    win.add(image);
                }
            },
            maximizable: true,
            width: 680,
            title: i18n.getKey('preview'),
            items: imageItems
        });
        window.show();
    };

    img.src = imageUrl;
}

JSGetQueryString = Ext.ux.util.getQueryString = function (name) {
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
    var r = window.location.search.substr(1).match(reg);
    if (r != null) {
        return unescape(decodeURIComponent(r[2]));//decodeURIComponent解码
    } else {
        return '';
    }
};

JSGetUUID = Ext.ux.util.getUUID = function (separator = '-') {
    var d = new Date().getTime();
    var uuid = `xxxxxxxx${separator}xxxx${separator}4xxx${separator}yxxx${separator}xxxxxxxxxxxx`.replace(/[xy]/g, function (c) {
        var r = (d + Math.random() * 16) % 16 | 0;
        d = Math.floor(d / 16);
        return (c == 'x' ? r : (r & 0x7 | 0x8)).toString(16);
    });
    return uuid;
};
//手动记录面包屑
JSCaptureBreadcrumb = Ext.ux.util.captureBreadcrumb = function (message, category, data) {
    window.Raven.captureBreadcrumb({
        message: message,
        category: category,
        data: data
    });
};
//手动上传错误
JSCaptureMessage = Ext.ux.util.captureMessage = function (message, options) {
    window.Raven.captureMessage(message, options);
};
//获取到当前页面iframe的title
JSGetCurrentIframeTitle = Ext.ux.util.getPanelTitle = function () {
    var pageTitle = null;
    var tabs = top.Ext.getCmp('tabs');
    if (tabs && tabs.items.items.length > 1) {
        for (var i = 0; i < tabs.items.items.length; i++) {
            if (tabs.items.items[i].url && (tabs.items.items[i].url.indexOf(location.pathname) != -1)) {
                pageTitle = tabs.items.items[i].title
            }
        }
        //如果在主tabs中找不到，则到产品配置选项里查找
        var productConfigTab = tabs.getComponent('productconfig');
        if (pageTitle == null && productConfigTab) {
            for (var i = 0; i < top.frames.length; i++) {
                try {
                    if (top.frames[i].location.href == productConfigTab.url) {
                        var builderConfigTab = top.frames[i].Ext.getCmp('builderConfigTab');//获取到产品配置iframe下指定组件
                        for (var j = 0; j < builderConfigTab.items.items.length; j++) {
                            if (builderConfigTab.items.items[j].initialConfig && (builderConfigTab.items.items[j].initialConfig.html.indexOf(location.pathname)) != -1) {
                                pageTitle = '产品配置中的' + builderConfigTab.items.items[j].title;
                                break;
                            }
                        }
                    }
                } catch (e) {
                    console.log(e)
                }
            }
        }
        //如果在主tabs中找不到，则到网站配置配置选项里查找
        var configgrouppage = tabs.getComponent('configgrouppage');
        if (pageTitle == null && configgrouppage) {
            //找到对应的iframe
            try {
                for (var i = 0; i < top.frames.length; i++) {
                    if (top.frames[i].location.href == configgrouppage.url) {
                        var configCenterPanel = top.frames[i].Ext.getCmp('configCenterPanel');//获取到该iframe下指定组件
                        for (var j = 0; j < top.frames[i].frames.length; j++) {//该死，为啥嵌套这么多次
                            if (top.frames[i].frames[j].location.href.indexOf(location.pathname) != -1) {
                                pageTitle = '网站配置中的' + i18n.getKey(configCenterPanel.items.items[0].id);
                                break;
                            }
                        }
                    }
                }
            } catch (e) {
                console.log(e)
            }
        }
        return pageTitle;
    }
    if (tabs && tabs.rendered == false) {
        //说明是在登录页面
        return '登录'
    } else {
        return '主界面'
    }

}

/*
 //是否为正式环境
 JSWebsiteIsStage = Ext.ux.util.isStage = function(){
 return top.websiteMode == 'Stage';
 };
 */
/**
 * 上传图片的处理方法
 * @param options
 */

Ext.ux.util.uploadByJqueryForm = function (options) {
    var scope = options.scope;
    if (Ext.fly(options.form).down('input').dom.name) {
        //有值就不处理
    } else {
        //以前不管是啥name，最终都用files，现在需根据name字段来
        Ext.fly(options.form).down('input').dom.name = 'files';
    }
    var request = {
        type: 'post',
        url: options.url ? options.url : adminPath + 'api/files',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        success: function (response) {
            options.form.remove();
            //发送成功
            console.log(response)
            if (response.success == false || response.Success == false) {
                //服务器程序错误
                if (options.failure) {
                    options.failure.call(scope || this, response);
                } else {
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey(response.data.message || response.ErrMsg));
                }
            } else {
                //配置有success回调方法的处理
                if (options.success) {
                    options.success.call(scope || this, response);
                }
            }
        },
        error: function (XmlHttpRequest, textStatus, errorThrown) {
            var pageTitle = JSGetCurrentIframeTitle();
            JSCaptureMessage('页面' + pageTitle + '中,文件上传报错', {
                message: '文件上传报错',
                level: 'error',
                tags: {
                    clientUrl: location.href,
                    serverUrl: options.url ? options.url : adminPath + 'api/files'
                },
                extra: {
                    response: errorThrown
                }
            })
            if (options.failure) options.failure.call(scope, textStatus);

        }
    }
    var fileFiled = options.form.querySelectorAll('[type=file]')[0];
    JSCaptureBreadcrumb(
        '上传文件',
        'operation',
        {
            url: request.url,
            files: [...fileFiled.files].forEach(function (item) {
                return {
                    "Size": item.size,
                    "Type": item.type,
                    Name: item.name,
                    LastModifiedDate: item.lastModifiedDate
                }
            })
        }
    );
    $(options.form).ajaxSubmit(request);

}
/**
 * 收集ajax请求报错信息,不处理Rest请求的报错，应为rest请求有自己的处理程序，故区分开，不重复报错
 * @param options
 */
JSAjaxRequestDeal = Ext.ux.util.ajaxRequestDeal = function () {
    var httpStatusInfo = {
        401: '当前请求需要用户验证',
        403: '服务器已经理解请求，但是拒绝执行它',
        404: '请求的资源未被在服务器上发现',
        405: '请求行中指定的请求方法不能被用于请求相应的资源',
        408: '请求超时'
    }
    /**
     * 对应一些特殊的接口，统一的处理方法是会报错，故目前不对这些接口进行监控
     * @param url
     * @returns {boolean}
     */
    testSpecialUrl = function (url) {
        //specialUrl该变量中的接口为非正常格式的返回数据接口，sentry不记录
        var specialUrl = [
            /material\/graphviz\/+?/,
            /processDiagram+?/,
            /productAttributeMappingDiagrams/,
            /simplifyMaterialViewTypeDiagrams/,
            /productMaterialViewTypeDiagrams/
        ];//一个记录返回数据格式不规范的url/或正则表达式的集合，比如请求报表的url
        var joinRegExp = function (patterns) {
            var sources = [],
                i = 0,
                len = patterns.length,
                pattern;
            for (; i < len; i++) {
                pattern = patterns[i];
                if (Object.prototype.toString.call(patterns[i]) === '[object String]') {
                    sources.push(pattern.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, '\\$1'));
                } else if (pattern && pattern.source) {
                    sources.push(pattern.source);
                }
            }
            return new RegExp(sources.join('|'), 'i');
        }
        specialUrl = specialUrl.length ? joinRegExp(specialUrl) : false;
        if (!!specialUrl.test && specialUrl.test(url)) {//校验是否在不提交的路径中
            return false;//不处理
        } else {
            return true;
        }
    };
    var beforeSendRequest = function (conn, options) {
        if (testSpecialUrl(options.url) == false) {
            return;
        }
        if (!options.hasOwnProperty('proxy')) {
            JSCaptureBreadcrumb(
                '发送ajax请求',
                'operation',
                {
                    action: options.action,
                    binary: options.binary,
                    callback: options.callback,
                    url: options.url,
                    disableCaching: options.disableCaching,
                    failure: options.failure,
                    method: options.method,
                    params: options.params,
                    records: options.records,
                    timeout: options.timeout,
                    jsonData: options.jsonData
                }
            )
        }
    };
    var afterRequestException = function (conn, response, options) {
        if (testSpecialUrl(options.url) == false) {
            return;
        }
        var level = 'error';
        var pageTitle = JSGetCurrentIframeTitle();
        if (!options.hasOwnProperty('proxy')) {//原生的ajax请求
            if (response.status == 0) {
                level = 'info';
                if (response.timedout) {//这是请求超时的处理
                    JSCaptureMessage('请求超时', {
                        message: '请求超时',
                        level: level,
                        tags: {
                            clientUrl: location.href,
                            serverUrl: options.url,
                            status: response.status
                        },
                        extra: {
                            request: options,
                            message: '向' + options.url + '发送' + options.method + '请求，请求超时'
                        }
                    })
                    response.responseText = JSON.stringify({
                        data: {
                            message: '请求超时'
                        }
                    });
                    return;
                } else {
                    level = 'info';
                    var message = '由于用户在http返回前关闭/取消，或者防火墙等原因，会造成http请求没有status信息。';
                    JSCaptureMessage(message, {
                        message: message,
                        level: level,
                        tags: {
                            clientUrl: location.href,
                            serverUrl: options.url,
                            status: response.status
                        },
                        extra: {
                            request: options,
                            message: message
                        }
                    })
                    return;
                }
            } else if (response.status == 400) {
                level = 'warning';
            } else if (response.status == 401) {
                var message = '登录凭证无效，请重新登录！';
                response.responseText = Ext.JSON.encode({
                    data: {
                        message: message
                    }
                });
                return;
            } else if (response.status == 404) {
                var message = '服务器中无法找到指定接口。';
                JSCaptureMessage(message, {
                    message: message,
                    level: level,
                    tags: {
                        clientUrl: location.href,
                        serverUrl: options.url,
                        status: response.status
                    },
                    extra: {
                        request: options,
                        message: message
                    }
                });
                response.responseText = Ext.JSON.encode({
                    data: {
                        message: message
                    }
                });
                return;
            } else if (/^4\d+.$/.test(response.status)) {//处理其他4开头的错误
                var message = '客户端请求数据错误';
                level = 'warning';
                JSCaptureMessage(message, {
                    message: message,
                    level: level,
                    tags: {
                        clientUrl: location.href,
                        serverUrl: options.url,
                        status: response.status
                    },
                    extra: {
                        request: options,
                        message: message,
                        response: response.responseText
                    }
                })
                response.responseText = Ext.JSON.encode({
                    data: {
                        message: message
                    }
                });
                return;
            } else if (response.status == 502) {//处理5开头的错误  /^5\d+.$/.test(response.status)
                var message = '服务端服务错误,502';
                level = 'error';
                JSCaptureMessage(message, {
                    message: message,
                    level: level,
                    tags: {
                        clientUrl: location.href,
                        serverUrl: options.url,
                        status: response.status
                    },
                    extra: {
                        request: options,
                        message: message,
                        response: response.responseText
                    }
                })
                response.responseText = Ext.JSON.encode({
                    data: {
                        message: '服务端服务错误，502'
                    }
                });
                return;
            }
            var responseText = Ext.JSON.decode(response.responseText);
            var responseMessage = responseText.data ? responseText.data.message : '请求接口：' + options.url + '失败';
            var message = (pageTitle + '页面中,' + responseMessage);
            JSCaptureMessage(message, {
                message: message,
                level: level,
                tags: {
                    clientUrl: location.href,
                    serverUrl: options.url,
                    httpStatusCode: response.status
                },
                extra: {
                    request: {
                        binary: options.binary,
                        disableCaching: options.disableCaching,
                        headers: options.headers,
                        method: options.method,
                        jsonData: Ext.JSON.encode(options.jsonData),
                        timeout: options.timeout,
                        url: options.url
                    },
                    response: responseText

                }
            })
        } else {//rest请求该处不作处理，处理程序在EXT.data.Rest中
        }
    };
//仅处理状态为200,但是服务端执行失败的返回结,也不处理proxy的请求，因为uxrest中，exception事件跟原生的不同，范围更大
    var afterRequestcomplete = function (e, response, request) {
        if (testSpecialUrl(request.url) == false) {
            return;
        }
        if (request && request.hasOwnProperty('proxy')) {
            return;
        }
        if (!Ext.isEmpty(response.status)) {
            if (response.status === 200) {
                const data = response.responseText;

                // 使用正则判断返回值是否可被解析
                function checkStringFormat(str) {
                    var regex = /^\{.*\}$/;
                    return regex.test(str);
                }

                // 判断是否是可解析数据
                if (checkStringFormat(data)) {
                    var responseText = JSON.parse(data);
                    if (responseText.success == false) {
                        var pageTitle = JSGetCurrentIframeTitle();
                        var url = request.url;
                        var level = 'error';
                        var tags = {
                            clientUrl: location.href,
                            serverUrl: url,
                            httpStatusCode: responseText.status
                        };
                        var responseMessage = responseText.data ? responseText.data.message : '请求接口：' + url + '失败';
                        var message = pageTitle + '页面中,' + responseMessage;
                        if (responseText.data.message == 'Access Denied') {
                            message = '无权限请求该URL：' + url + '对应的资源';
                            level = 'info';
                            tags = {
                                clientUrl: location.href,
                                serverUrl: url,
                                httpStatusCode: responseText.status,
                                message: "Access Denied"
                            }
                        } else if (responseText.data.message == 'username or password not correct!') {
                            message = 'username or password not correct!';
                            level = 'info';
                            tags = {
                                clientUrl: location.href,
                                serverUrl: url,
                                httpStatusCode: responseText.status,
                                message: "Access Denied"
                            }
                        }
                        JSCaptureMessage(message, {
                            message: message,
                            level: level,
                            tags: tags,
                            extra: {
                                request: {
                                    binary: request.binary,
                                    disableCaching: request.disableCaching,
                                    headers: request.headers,
                                    method: request.method,
                                    params: request.params,
                                    timeout: request.timeout,
                                    url: request.url
                                },
                                response: responseText
                            }
                        })
                    }
                } else {
                    return
                }
            } else {
                return;
            }
        }
    }
    Ext.Ajax.on('requestcomplete', afterRequestcomplete);
    Ext.Ajax.on('beforerequest', beforeSendRequest);
    Ext.Ajax.on('requestexception', afterRequestException);
};
/**
 * 处理401报错，重新登录
 * @constructor
 */
JSDeal401Exception = function () {
    //只要是401的,覆盖掉所有failure的错误处理
    Ext.Ajax.on('requestexception', function (conn, response, options) {
        if (response.status == 401) {
            options.failure = function (response, options) {
                JSUserLogin();
            };
        }
    });
};

/**
 * 把数组数据导出到excel
 * @type {Ext.ux.util.tableToExcel}
 */
JSExportExcel = Ext.ux.util.exportExcel = function tableToExcel(arrayData, fileName) {
    var titleArr = [];
    var str = '';
    for (var i = 0; i < arrayData.length; i++) {
        for (var item in arrayData[i]) {
            if (titleArr.indexOf(item) == -1) {
                titleArr.push(item);
            }
        }
    }
    titleArr = titleArr.map(function (i) {
        return i18n.getKey(i);
    })
    str = titleArr.toString() + '\n';
    for (let i = 0; i < arrayData.length; i++) {
        for (let item in arrayData[i]) {
            str += `${arrayData[i][item] + '\t'},`;
        }
        str += '\n';
    }
    let uri = 'data:text/csv;charset=utf-8,\ufeff' + encodeURIComponent(str);
    let link = document.createElement("a");
    link.href = uri;
    link.download = (fileName || JSGetUUID()) + ".csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
/**
 * 文本自动换行，主要用于grid中数据较多的列,
 * 如果用于高度随内容变化的grid中，请用auto_word_break_column
 * @type {function(*): string}
 */
JSAutoWordWrapStr = Ext.ux.util.autoWordWrapStr = function autoWordWrapStr(input) {
    return '<div class="auto-word-wrap-str">' + input + '</div>'
}
/**
 * 把指定的数据输出到txt
 */
JSExportTxt = Ext.ux.util.exportTxt = function (data, fileName) {
    var str = JSON.stringify(data);
    let uri = 'data:text/csv;charset=utf-8,\ufeff' + encodeURIComponent(str);
    let link = document.createElement("a");
    link.href = uri;
    link.download = (fileName || (new Date().toLocaleString())) + ".txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
/**
 * 改变指定url中指定参数的参数值
 * @type {function(*, *, *): (*|string)}
 */
JSCnageURLArgValue = Ext.ux.util.changeURLArgValue = function (url, arg, arg_val) {
    var pattern = arg + '=([^&]*)';
    var replaceText = arg + '=' + arg_val;
    if (url.match(pattern)) {
        var tmp = '/(' + arg + '=)([^&]*)/gi';
        tmp = url.replace(eval(tmp), replaceText);
        return tmp;
    } else {
        if (url.match('[\?]')) {
            return url + '&' + replaceText;
        } else {
            return url + '?' + replaceText;
        }
    }
}

/**
 *
 * @param url
 * @param method
 * @param async
 * @param jsonData
 * @param successMsg
 * @param callback
 * @returns {{}}
 */
JSAjaxRequest = Ext.ux.util.ajaxRequest = function (url, method, async, jsonData, successMsg, callback, showMask, otherConfig, msgParams) {
    // 用弹窗还是通知
    function isAlertOrInform(type, status, msg, callBack) {
        var typeGather = {
            alert: function () {
                var statusGather = {
                    success: function () {
                        Ext.Msg.alert(i18n.getKey('提示'), msg, callBack);
                    },
                    failure: function () {
                        Ext.Msg.alert(i18n.getKey('请求失败'), msg, callBack);
                    }
                }
                statusGather[status]();
            },
            inform: function () {
                var statusGather = {
                    success: {
                        type: 'success',
                        title: msg,
                        text: '',
                        callback: callBack
                    },
                    failure: {
                        type: 'error',
                        title: '错误信息',
                        text: msg,
                        callback: callBack
                    }
                };

                JSShowNotification(Ext.Object.merge({
                    title: '通知',
                }, statusGather[status]));
            }
        };
        return typeGather[type]();
    }

    var result = {},
        msgType = msgParams?.type || 'alert',
        msgCallBack = msgParams?.callBack,
        methodGather = {
            POST: i18n.getKey('添加成功'),
            PUT: i18n.getKey('修改成功'),
            DELETE: i18n.getKey('删除成功'),
            GET: ''
        }

    if (successMsg != false) {
        successMsg = successMsg || methodGather[method];
    }
    if (showMask == true) {
        JSSetLoading(showMask, '加载中...');
    }
    Ext.Ajax.request(Ext.Object.merge({
        url: encodeURI(url),
        method: method,
        async: Ext.isEmpty(async) ? true : !!async,//默认为true,即异步请求
        jsonData: jsonData,
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        success: function (response) {
            const data = response.responseText;

            // 使用正则判断返回值是否可被解析
            function checkStringFormat(str) {
                var regex = /^\{.*\}$/;
                return regex.test(str);
            }

            // 判断是否是可解析数据
            if (checkStringFormat(data)) {
                var responseMessage = Ext.JSON.decode(response.responseText),
                    getData = responseMessage?.data,
                    message = getData?.message;

                if (responseMessage.success) {
                    if (successMsg) {
                        isAlertOrInform(msgType, 'success', successMsg, msgCallBack);
                    }
                    result = getData?.content || getData;
                } else {
                    isAlertOrInform(msgType, 'failure', message);
                }
            } else {
                result = response.responseText;
            }

        },
        failure: function (response) {
            var responseMessage = Ext.JSON.decode(response.responseText),
                message = responseMessage.data.message;

            isAlertOrInform(msgType, 'failure', message);
        },
        callback: function (require, success, response) {
            JSSetLoading(false);
            if (callback) {
                callback(require, success, response);
            }
        }
    }, otherConfig));
    return result;
},

    /**
     *
     *  进入产品配置前，检查产品是否锁定，把结果存入cookie,
     *  以便所有产品配置相关页面根据{productId}_isLock这个字段来对页面进行控制
     * @param productId
     */
    JSCheckProductIsLock = Ext.ux.util.checkProductIsLock = function (productId) {
        var url = adminPath + 'api/productlockconfigs/checkIsLock/' + productId;
        var isLock = null;/*Ext.util.Cookies.get(productId + '_isLock');之前不要每个界面都请求是否锁定，现在每个界面单独请求是否锁定*/
        var panelEditAction = Ext.util.Cookies.get('productEditAction');//优先级最高，根据权限体系来
        if (panelEditAction == 'true') {
            if (Ext.isEmpty(isLock)) {
                JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                    var response = Ext.JSON.decode(response.responseText);
                    var success = response.success;
                    isLock = response.data;
                    if (success == true) {
                        Ext.util.Cookies.set(productId + '_isLock', isLock, null, '/' + top.pathName);

                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), '检查产品的锁定状态失败');
                    }
                })
                //旧的权限体系的检查

            } else {
            }
            return (isLock == true ? true : false);
        } else if (panelEditAction == 'false') {
            return true;
        }
    }
/**
 * 主页遮罩层
 * active / hide
 */
homeMask = Ext.ux.util.homeMask = function (status, maskText) {
    var mainHome = top.Ext.getCmp('mainHome');
    if (!mainHome) {
        return;

    } else {
        if (status === 'active') {
            mainHome.setLoading(maskText)
        } else if (status === 'hide') {
            mainHome.setLoading(false);
        }
    }
}
/**
 * 锁定配置页面，不给保存修改
 * 按钮上配置 allowLock:false来标识是否可以通过lock来控制
 * @type {Ext.ux.util.lockConfig}
 */
JSLockConfig = Ext.ux.util.lockConfig = function (page) {
    //对action列设置
    var actionColumn = page.down('actioncolumn');
    if (actionColumn) {
        for (var i = 0; i < actionColumn.items.length; i++) {
            var item = actionColumn.items[i];
            if (item.iconCls == 'icon_edit icon_margin') {
                item.iconCls = 'icon_query';
            }
            if (item.iconCls == 'icon_remove icon_margin') {
                item.disabled = true;
            }
        }
    }
    //对工具栏进行设置
    var lockMsg = '当前的配置状态为：锁定';
    var toolbar = page.down("toolbar[@dock='top']");
    if (toolbar) {
        for (var i = 0; i < toolbar.items.length; i++) {
            var item = toolbar.items.items[i];
            if (item.allowLock == false) {//按钮上如果该属性为false，就不进行控制
                continue;
            }
            if (item.setDisabled) {
                item.setDisabled(true);
            }
        }
        var msgDisplay = toolbar.getComponent('msgDisplay');
        if (msgDisplay) {
            msgDisplay.setValue(lockMsg);
            msgDisplay.setDisabled(false);
            msgDisplay.show();
        } else {
            toolbar.add({
                itemId: 'msgDisplay',
                xtype: 'displayfield',
                flex: 1,
                value: lockMsg,
                fieldStyle: {
                    color: 'red'
                },
                listeners: {
                    afterrender: function (displayField) {
                        if (Ext.isEmpty(displayField.value)) {
                            displayField.hide();
                        }
                    }
                }
            })
        }
    }
}
debug = function (obj, f) {
    var props = "";
    if (typeof (obj) == "object") {
        for (var p in obj) {
            if (typeof (obj[p]) == "function") {
                if (f) props += p + "= function\n";
            } else {
                props += p + "=" + obj[p] + ";  ";
            }
        }
    } else props = obj;
    alert(props);
}
Ext.ns('Qpp', 'Qpp.CGP', 'Qpp.CGP.util');

/**
 *
 * @param attribute
 * @param defaults
 * @returns {{isComponent}|{}|Ext.Class|*}
 */
Qpp.CGP.util.createColumnByAttribute = function (attribute, defaults) {
    if (!attribute.get('inputType')) {
        throw Error('attribute should be a CGP.Model.Attribute instance!');
    }
    var inputType = attribute.get('inputType');
    var value = attribute.get('value');
    var options = attribute.get('options');
    var selectType = attribute.get('selectType');
    var item = {};
    item.name = attribute.get('id') + '';
    item.width = 300; //default width
    if (attribute.get('sku') === true) {
        item.fieldLabel = new Ext.Template('<font color=\'red\'>', attribute.get('name'), '</font>').apply();
    } else {
        item.fieldLabel = attribute.get('name');
    }
    item.itemId = attribute.get('attributeValueId');
    if (attribute.get('required')) {
        item.allowBlank = false;
    }
    switch (inputType) {
        case 'Color':
        case 'DropList':

            //使用单选的combobox
            item.xtype = 'combobox';
            item.displayField = 'displayValue';
            item.valueField = 'id';
            item.haveReset = true;
            item.editable = false;
            item.store = new Ext.data.Store({
                fields: ['id', 'name', 'displayValue', 'value'],
                data: options
            });
            if (value) {
                if (Ext.isNumber(value)) {
                    item.value = value;
                } else if (Ext.isString(value)) {
                    item.value = Ext.Number.from(value);
                }
            }
            break;
        case 'DiyDesign':
        case 'TextField':
            item.xtype = 'textfield';
            if (value) {
                item.value = value;
            }
            break;
        case 'TextArea':
        case 'DiyConfig':
            item.xtype = 'textarea';
            item.width = 600;
            item.height = 200;
            if (value) {
                item.value = value;
            }
            break;
        case 'Date':
            item.xtype = 'datefield';
            item.editable = false;
            item.format = 'Y-m-d';
            if (value) {
                item.value = value;
            }
            break;
        case 'File':
            item.type = 'fileuploadfield';
            break;
        case 'CheckBox':
            item.xtype = 'checkboxgroup';
            item.width = 600;
            var optionItems = [];
            var optionIds = Ext.clone(value);
            if (optionIds && Ext.isString(optionIds)) {
                optionIds = optionIds.split(',');
            }
            Ext.Array.each(options, function (option) {
                var optionItem = {
                    name: item.name,
                    inputValue: option.id,
                    boxLabel: option.name,
                    columnWidth: .3
                };

                if (optionIds && Ext.isArray(optionIds) && Ext.Array.contains(optionIds, option.id + '')) {
                    optionItem.checked = true;
                }
                optionItems.push(optionItem);
            })
            item.items = optionItems;
            break;

        case 'RadioButtons':
            item.xtype = 'radiogroup';
            item.width = 600;
            var optionItems = [];
            Ext.Array.each(options, function (option) {
                var optionItem = {
                    name: item.name,
                    inputValue: option.id,
                    boxLabel: option.name,
                    columnWidth: .3
                };

                if (value && value == (option.id + '')) {
                    optionItem.checked = true;
                }
                optionItems.push(optionItem);
            })
            item.layout = 'column';
            item.items = optionItems;
            break;
        case 'YesOrNo':
            item.xtype = 'radiogroup';
            var yesItem = {
                name: item.name,
                inputValue: 'YES',
                boxLabel: 'YES'
            }
            var noItem = {
                name: item.name,
                inputValue: 'NO',
                boxLabel: 'NO'
            }
            if (value) {
                if (value == 'YES') {
                    yesItem.checked = true;
                } else if (value == 'NO') {
                    noItem.checked = true;
                }
            }
            item.items = [yesItem, noItem];
            item.columns = 2;
            break;
    }

    item = Ext.apply(item, defaults || {});

    var column = Ext.widget(item);
    return column;

};
/**
 * attribute 数据非model
 * defaults 组件的默认配置
 * value 该组件的值
 * 不再根据inputType来选择输入组件，
 * 选项类型一致用combo,multicombo
 * 输入类型用Textfield,numberfield处理一半输入，
 * 用Datefield来处理Date
 */
Qpp.CGP.util.createFieldByAttributeV2 = function (attribute, defaults, value, attributeOptions) {
    var inputType = attribute['inputType'];
    var selectType = attribute['selectType'];
    var options = attributeOptions || attribute['options'];
    var valueType = attribute['valueType'];
    var item = {};
    item.name = attribute['id'] + '';
    item.fieldLabel = attribute['name'] + (attribute['id'] ? ' (' + attribute['id'] + ')' : '');
    item.value = item.value ? item.value : null;
    if (options.length > 0) {//选项类型
        item.displayField = 'displayName';
        item.valueField = 'id';//不需要id
        item.editable = false;
        item.haveReset = true;
        item.multiSelect = selectType == 'MULTI' ? true : false;
        item.xtype = selectType == 'MULTI' ? 'multicombobox' : 'combo';
        item.store = new Ext.data.Store({
            fields: [
                'id',
                'name',
                {
                    name: 'value',
                    type: valueType == 'Boolean' ? 'boolean' : 'string'
                },
                {
                    name: 'displayName',
                    type: 'string',
                    convert: function (value, record) {
                        var id = record.raw['id'];
                        var str = record.raw['displayValue'] + (id ? '<' + id + '>' : '');
                        return str;
                    }
                }
            ],
            data: options
        });
    } else if (inputType == 'Date' || valueType == 'Date') {//输入类型
        item.xtype = 'datetimefield';
        item.editable = false;
        item.format = "Y-m-d H:i:s";
        if (item.value) {
            item.value = new Date(parseInt(item.value));
        }
    } else if (inputType == 'YesOrNo') {
        item.xtype = 'radiogroup';
        var yesItem = {
            name: item.name,
            inputValue: 'YES',
            boxLabel: 'YES',
        }
        var noItem = {
            name: item.name,
            inputValue: 'NO',
            boxLabel: 'NO',
        }
        if (value) {
            if (value == 'YES') {
                yesItem.checked = true;
            } else if (value == 'NO') {
                noItem.checked = true;
            }
        }
        item.items = [yesItem, noItem];
        item.columns = 2;
    } else if (valueType == 'Number' || valueType == 'int') {
        var allowDecimals = true;
        var allowExponential = true;
        if (valueType == 'int') {
            allowDecimals = false;
            allowExponential = false;
        }
        item.xtype = 'numberfield';
        item.decimalPrecision = 8;
        item.allowDecimals = allowDecimals;
        item.allowExponential = allowExponential;
    } else if (valueType == 'Boolean') {
        item.displayField = 'display';
        item.valueField = 'value';//不需要id
        item.editable = false;
        item.multiSelect = selectType == 'MULTI' ? true : false;
        item.xtype = 'combo';
        item.store = new Ext.data.Store({
            fields: ['value', 'display'],
            data: [
                {
                    value: true,
                    display: 'true'
                },
                {
                    value: false,
                    display: 'false'
                }
            ]
        });
    } else {
        item.xtype = 'textfield';
    }
    item = Ext.Object.merge(item, defaults);
    return item;
};
//对象去重
JSUnRepeatObject = Ext.ux.util.unRepeatObject = function (objectArray) {
    function unRepeatObject(arr) {
        var tmepArr = [];
        // 将数组对象转成数组字符串
        var newStr = changeArrStr(arr);
        newStr.sort();
        // 数组去重
        for (var i = 0; i < newStr.length; i++) {
            if (newStr[i] !== tmepArr[tmepArr.length - 1]) {
                tmepArr.push(newStr[i]);
            }
        }
        var newArr = [];
        // 新数组字符串转成数组对象
        for (var i = 0; i < tmepArr.length; i++) {
            newArr.push(JSON.parse(tmepArr[i]));
        }
        return newArr;
    }

    /**
     * 数组内容对象转成字符串,去空,排序
     * @param {Object} arr
     * @return {Array} newArr
     */
    function changeArrStr(arr) {
        var newArr = [];
        if (arr.length !== 0) {
            for (var i = 0; i < arr.length; i++) {
                var thisObj = sortObjectFun(arr[i]);
                var thisStr = JSON.stringify(thisObj);
                thisStr = thisStr.replace(/(\s|[\t])/g, ''); // 去除空格及\t空白字符
                newArr.push(thisStr);
            }
        }
        return newArr;
    }

    /**
     * 对象排序
     * @param {Object} obj
     * @return {Object} newObj
     */
    function sortObjectFun(obj) {
        var keyArr = [];// 对象的key
        for (var item in obj) {
            keyArr.push(item);
        }
        ;
        keyArr.sort(); // 降序
        var newObj = {};
        for (var i = 0; i < keyArr.length; i++) {
            newObj[keyArr[i]] = obj[keyArr[i]]
        }
        return newObj;
    }

    return unRepeatObject(objectArray);
};
//数组去重 xiu
JSUnRepeatArray = Ext.ux.util.unRepeatArray = function (array) {
    return array.reduce((uniqueArray, currentValue) => {
        if (!uniqueArray.includes(currentValue)) {
            uniqueArray.push(currentValue);
        }
        return uniqueArray;
    }, []);
};
//求数组的交集
JSArrayIntersection = Ext.ux.util.arrayIntersection = function (array1, array2) {
    function equals(param, param2) {
        return JSON.stringify(param) === JSON.stringify(param2);
    }

    function getCountByItem(objects, item) {
        var count = 0;
        for (var i = 0; i < objects.length; i++) {
            if (equals(objects[i], item)) {
                count++;
            }
        }
        return count;
    }

    function getRepeatItems(objects, objects2) {
        var tempObjects = objects.concat(objects2);
        var repeatItems = [];
        for (var i = 0; i < tempObjects.length; i++) {
            var itemCount = getCountByItem(tempObjects, tempObjects[i]);
            if (itemCount > 1) {
                repeatItems.push(tempObjects[i]);
                tempObjects[i] = null;
            }
        }
        return repeatItems;
    }

    return getRepeatItems(array1, array2);
};
//检查页面操作按钮权限
JSCheckPageOprationPms = Ext.ux.util.checkPageOprationPms = function (arr) {
    var permissionArray = [];
    Ext.Object.each(arr, function (categoryItemKey, categoryItem) {
        //if(categoryItemKey = )
        Ext.Object.each(categoryItem, function (itemKey, item) {
            permissionArray.push(item)
        })
    });
    permissionArray = JSUnRepeatObject(permissionArray);
    var requestParam = {
        method: "POST",
        async: false,
        url: dataCenterPath + 'api/security/acp/getPrivilegeCheckList',
        jsonData: permissionArray,
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        success: function (resp) {
            var result = eval('(' + resp.responseText + ')');
            if (result.success) {
                Ext.Object.each(arr, function (categoryItemKey, categoryItem) {
                    Ext.Object.each(categoryItem, function (itemKey, item) {
                        if (Ext.isEmpty(JSArrayIntersection(JSUnRepeatObject([item]), JSUnRepeatObject(result.data)))) {
                            categoryItem[itemKey] = false;
                        } else {
                            categoryItem[itemKey] = true;
                        }

                    })
                })
            } else {
                Ext.Msg.alert(i18n.getKey('prompt'), result.data.message);
                throw new Error('验证用户权限失败！');
            }
        },
        failure: function (resp) {
            var response = Ext.JSON.decode(resp.responseText);
            Ext.Msg.alert(i18n.getKey('请求失败'), response.data.message);
            throw new Error('验证用户权限失败！');
        }
    };
    Ext.Ajax.request(requestParam);
};

/**
 * 弹窗显示json格式数据
 * @type {Ext.ux.util.showJsonData}
 */
JSShowJsonData = Ext.ux.util.showJsonData = function (data, title, textConfig, winConfig) {
    var valueString = JSON.stringify(data, null, "\t");
    Ext.apply(Ext.form.VTypes, {
        json: function (value) {//验证方法名
            try {
                var a = JSON.parse(value);
                if (Object.prototype.toString.call(a) == '[object Object]' && !Ext.Object.isEmpty(a)) {
                    return true;
                }
            } catch (e) {
                return false;
            }

        },
        jsonText: '非法JSON数据'
    });
    var win = Ext.create("Ext.window.Window", Ext.Object.merge({
        modal: true,
        maximizable: true,
        constrain: true,
        layout: 'fit',
        width: 600,
        height: 400,
        title: title,
        items: [
            Ext.Object.merge({
                xtype: 'textarea',
                itemId: 'JSONTextarea',
                vtype: 'json',
                fieldLabel: false,
                value: valueString
            }, textConfig)
        ]
    }, winConfig));
    win.show();
}
/**
 * 显示表达式
 * @type {Ext.ux.util.showExpression}
 */
JSShowExpression = Ext.ux.util.showExpression = function (data, title, textConfig, winConfig) {
    var win = Ext.create("Ext.window.Window", Ext.Object.merge({
        modal: true,
        maximizable: true,
        constrain: true,
        layout: 'fit',
        width: 600,
        height: 400,
        title: title,
        items: [
            Ext.Object.merge({
                xtype: 'expression_textarea',
                itemId: 'expression_textarea',
                fieldLabel: false,
                hideToolbar: {
                    hideEdit: true,
                    hideTest: true,
                    hideExpression: true,
                },
                diySetValue: function (data) {
                    var me = this;
                    var expression = me.controller.splitFunctionBody(data);
                    me.setValue(expression)
                },
                listeners: {
                    afterrender: function () {
                        var me = this;
                        me.diySetValue(data)
                    }
                }
            }, textConfig)
        ]
    }, winConfig));
    win.show();
}
/**
 * @author leekn
 * 弹窗显示json格式数据
 * 附加tree视图展示
 * textConfig这个配置已经弃用
 * 数据源必须为object。如果传入的是array，转成object的形式，位置下标变成key,但这样改变了数据的格式，最合理的方法是数组数据放到一个对象中
 * @type {Ext.ux.util.showJsonData}
 *
 */
JSShowJsonDataV2 = Ext.ux.util.showJsonDataV2 = function (data, title, textConfig, winConfig) {
    var win = Ext.create('Ext.ux.window.ShowJsonDataWindowV2', Ext.Object.merge({
        height: 620,
        showValue: true,
        editable: false,
        readOnly: true,
        isHiddenRawDateForm: true,
        rawData: Ext.clone(data),
        title: title,
    }, winConfig));
    win.show();
}
/**
 * 清除数据中的null值键值对
 * @param data
 * @param isClearNullString 需要清除的空字符串的字段
 * @param excludeKeys 不进行处理的key列表
 */
JSClearNullValueKey = Ext.ux.util.showJsonData = function (data, clearNullStringArr = [], excludeKeys = []) {
    for (var i in data) {
        if (Ext.Array.contains(excludeKeys, i)) {
            //改字段不作任何处理
        } else {
            var value = data[i];
            if (value == null) {
                delete data[i];
            } else if (Ext.Array.contains(clearNullStringArr, i) && value === '') {
                delete data[i];
            } else if ((typeof (value) === 'object')) {
                JSClearNullValueKey(value, clearNullStringArr, excludeKeys);
            }
        }
    }
}
/**
 * 根据输入的表达式,和上下文数据进行校验
 * @param expression
 * @param usableContext 需要使用的上下文数据
 * @constructor
 */
JSValidValueEx = Ext.ux.util.ValidValueEx = function (expression = {
    clazz: "com.qpp.cgp.expression.Expression",
    expression: '',
    expressionEngine: "JavaScript",
    resultType: "Boolean"
}, initContext = {
    context: {},
    params: {}
}) {
    var valueEx = {
        expression: expression,
        clazz: "com.qpp.cgp.value.ExpressionValueEx",
        type: expression.resultType
    }
    //同步加载js
    Ext.Loader.syncRequire([
        'CGP.common.condition.RunValueExExpressionWin'
    ]);
    var win = Ext.getCmp('runValueExpressionWin') || Ext.create('CGP.common.condition.RunValueExExpressionWin', {
        valueEx: valueEx,
        initContext: initContext
    });
    win.show(null, function () {
        console.log('xxxxxxxxxx')
        win.refreshData(valueEx);
    });

}
/**
 * 把html代码在界面上显示，需转换其特殊字符
 * @param t
 * @constructor
 */
JSUbbToHtml = function (t) {
    return t = t.replace(/</gi, "&lt;"),
        t = t.replaceAll('\"', '&quot;'),
        t = t.replace(/>/gi, "&gt;"),
        t = t.replace(/\n/gi, "<br />"),
        t = t.replace(/\[code\](.+?)\[\/code\]/gi, function (t, e) {
            return phpcode(e)
        }),
        t = t.replace(/\[hr\]/gi, "<hr />"),
        t = t.replace(/\[\/(size|color|font|backcolor)\]/gi, "</font>"),
        t = t.replace(/\[(sub|sup|u|i|strike|b|blockquote|li)\]/gi, "<$1>"),
        t = t.replace(/\[\/(sub|sup|u|i|strike|b|blockquote|li)\]/gi, "</$1>"),
        t = t.replace(/\[\/align\]/gi, "</p>"),
        t = t.replace(/\[(\/)?h([1-6])\]/gi, "<$1h$2>"),
        t = t.replace(/\[align=(left|center|right|justify)\]/gi, '<p align="$1">'),
        t = t.replace(/\[size=(\d+?)\]/gi, '<font size="$1">'),
        t = t.replace(/\[color=([^\[\<]+?)\]/gi, '<font color="$1">'),
        t = t.replace(/\[backcolor=([^\[\<]+?)\]/gi, '<font style="background-color:$1">'),
        t = t.replace(/\[font=([^\[\<]+?)\]/gi, '<font face="$1">'),
        t = t.replace(/\[list=(a|A|1)\](.+?)\[\/list\]/gi, '<ol type="$1">$2</ol>'),
        t = t.replace(/\[(\/)?list\]/gi, "<$1ul>"),
        t = t.replace(/\[s:(\d+)\]/gi, function (t, e) {
            return smilepath(e)
        }),
        t = t.replace(/\[img\]([^\[]*)\[\/img\]/gi, '<img src="$1" border="0" />'),
        t = t.replace(/\[url=([^\]]+)\]([^\[]+)\[\/url\]/gi, '<a href="http://www.bejson.com/$1">$2</a>'),
        t = t.replace(/\[url\]([^\[]+)\[\/url\]/gi, '<a href="http://www.bejson.com/$1">$1</a>');
};
/**
 * 字符串转全角
 * @type {function(*): string}
 */
JSDoubleByte = Ext.ux.util.DoubleByte = function (txtstring) {
    var tmp = "";
    for (var i = 0; i < txtstring.length; i++) {
        if (txtstring.charCodeAt(i) == 32) {
            tmp = tmp + String.fromCharCode(12288);
        } else if (txtstring.charCodeAt(i) < 127) {
            tmp = tmp + String.fromCharCode(txtstring.charCodeAt(i) + 65248);
        } else {
            tmp += txtstring[i];
        }
    }
    return tmp;
}
/**
 * 是否含中文字符
 * @type {function(*=): boolean}
 */
JSHasCN = Ext.ux.util.HasCN = function (txtstring) {
    var regex = /.*[\u4e00-\u9fa5]+.*$/;
    return regex.test(txtstring);
}

/**
 *
 * @param name
 * @returns {boolean}
 */
JSIsIncludeFile = Ext.ux.util.IncludeFile = function (name) {
    var js = /js$/i.test(name);
    var es = document.getElementsByTagName(js ? 'script' : 'link');
    for (var i = 0; i < es.length; i++)
        if (es[i][js ? 'src' : 'href'].indexOf(name) != -1) {
            return true;
        }
    return false;
}
/**
 * @param grid 合并的grid
 * @param mergeType 合并类型【全列合并(mergeAll)、指定列合并(mergeAssign)、指定列判断合并(judgeMerge)】
 * @param cols 指定合并列数组 可以为空
 * @param judgeColumns 判断列数组 可以为空
 */
JSMergeCells = Ext.ux.util.MergeCells = function (grid, mergeType, cols, judgeColumns) {
    var arrayTr = document.getElementsByClassName("x-grid-row");
    var rowCount = arrayTr.length;//有多少行
    /**
     * 合并指定单元格，
     * row,col组成起点，
     * type确定合并方向，
     * 可选值为row,col,
     * num为需要合并的单元格数量
     * @param row
     * @param col
     * @param type
     * @param num
     */
    var merge = function (row, col, type, num) {
        if (num > 1) {
            switch (type) {
                case 'row':
                    var tds = Ext.get(grid.view.getNode(row)).query('td');
                    Ext.get(tds[col]).set({rowspan: num});
                    Ext.get(Ext.get(tds[col])).setStyle({'vertical-align': 'middle'});
                    for (i = row + 1; i < row + num; i++) {
                        Ext.get(Ext.get(grid.view.getNode(i)).query('td')[col]).setStyle({'display': 'none'});
                    }
                    break;
                case 'col':
                    var tds = Ext.get(grid.view.lockedView.getNode(row)).query('td');
                    Ext.get(tds[col]).set({colspan: num});
                    break;
            }
        }
    };
    if (Ext.isEmpty(cols)) {//没指定要合并那一列，就为整表合并
        cols = [];
        var count = grid.columnManager.getColumns().length;
        for (var i = 0; i < count; i++) {
            cols[i] = i;
        }
    }
    //从第一列开始
    for (var j = 0; j < cols.length; j++) {
        var colNumber = cols[j];
        for (var rowNumber = 0; rowNumber < rowCount - 1; rowNumber++) {//到倒数第二行停止
            var mergeInfo = {
                row: rowNumber,
                col: colNumber,
                spanNumber: 1
            };
            if (mergeType == 'mergeAssign') {
                mergeAssignColumns(rowNumber, colNumber, mergeInfo)
            } else if (mergeType == 'mergeAll') {
                mergeAllColumns(rowNumber, colNumber, mergeInfo)
            } else if (mergeType == 'judgeMerge') {
                conditionMergeAssignColumns(rowNumber, colNumber, mergeInfo, judgeColumns)
            }
        }

    }

    function mergeAssignColumns(rowNumber, colNumber, mergeInfo) {
        var cell = grid.view.getCellByPosition({row: rowNumber, column: colNumber});
        if (cell) {
            var currentInnerText = cell.el.dom.innerText;

            for (var i = rowNumber + 1; i < rowCount; i++) {
                var nextCell = grid.view.getCellByPosition({row: i, column: colNumber});
                if (!nextCell) break; // 检查是否存在下一个单元格

                var nextInnerText = nextCell.el.dom.innerText;
                if (currentInnerText === nextInnerText) {
                    mergeInfo.spanNumber++;
                    // 如果到达最后一行，执行合并
                    if (i === rowCount - 1) {
                        merge(mergeInfo.row, mergeInfo.col, 'row', mergeInfo.spanNumber);
                        break;
                    }
                } else {
                    // 合并并跳过合并的行
                    if (mergeInfo.spanNumber > 1) {
                        merge(mergeInfo.row, mergeInfo.col, 'row', mergeInfo.spanNumber);
                        rowNumber = rowNumber + mergeInfo.spanNumber - 1; // 更新行索引
                    }
                    break;
                }
            }
        }
    }

    function conditionMergeAssignColumns(rowNumber, colNumber, mergeInfo, judgeColumns) {

        for (var i = rowNumber + 1; i < rowCount; i++) {
            var equalResult = equalRowColumns(judgeColumns, i, rowNumber)
            if (equalResult) {
                mergeInfo.spanNumber++;
                if (i == rowCount - 1) {
                    merge(mergeInfo.row, mergeInfo.col, 'row', mergeInfo.spanNumber);
                    break;
                }
            } else {
                if (mergeInfo.spanNumber > 1) {
                    merge(mergeInfo.row, mergeInfo.col, 'row', mergeInfo.spanNumber);
                    //跳过合并的行
                    rowNumber = rowNumber + mergeInfo.spanNumber - 1;
                }
                break;
            }

        }

    }

    function mergeAllColumns(rowNumber, colNumber, mergeInfo) {
        for (var i = rowNumber + 1; i < rowCount; i++) {
            mergeInfo.spanNumber++;
            if (i == rowCount - 1) {
                merge(mergeInfo.row, mergeInfo.col, 'row', mergeInfo.spanNumber);
                break;
            }
        }
    }

    function equalRowColumns(judgeColumns, rowNumber, originalRowNumber) {
        var equalResult = true;
        for (var j = 0; j < judgeColumns.length; j++) {
            var judgeColumn = judgeColumns[j];
            var judgeCell = grid.view.getCellByPosition({row: originalRowNumber, column: judgeColumn});
            var currentInnerText = judgeCell.el.dom.innerText;
            var nextCell = grid.view.getCellByPosition({row: rowNumber, column: judgeColumn});
            var nextInnerText = nextCell.el.dom.innerText;
            if (equalResult == false) {
                equalResult = false;
            } else if (currentInnerText == nextInnerText) {
                equalResult = true;
            } else if (currentInnerText != nextInnerText) {
                equalResult = false;
            }
        }
        return equalResult;
    }
}

/**
 * @param showComp 显示组件
 * @param hideComp 隐藏组件
 * @type {Ext.ux.util.TriggerShow}
 */
JSTriggerShow = Ext.ux.util.TriggerShow = function (showComp, hideComp) {
    showComp.show();
    showComp.enable();
    hideComp.hide();
    hideComp.disable();
}

/**
 * 创建产品的上下文，只适用于可配置产品,该上下文只有产品的属性,该接口已经可以支持sku产品
 * @param productId 可配置产品id
 * @param path 上下文路径
 * @param filterFun 对数据的自定义过滤方法
 * @param enableCode 是否启用code数据
 * @type {Ext.ux.util.TriggerShow}
 */
JSBuildProductContentData = Ext.ux.util.BuildProductContentData = function (productId, path, filterFun, enableCode = true, allowArgsToAttrs = true) {
    var contentData = [];
    /*
        var url = adminPath + 'api/products/configurable/' + productId + '/skuAttrs';
    */
    //有Design属性和Sku属性
    var url = adminPath + 'api/products/configurable/' + productId + '/attributes';
    JSAjaxRequestForAttributeVersion(url, 'GET', false, null, null, function (require, success, response) {
        if (success) {
            var responseText = Ext.JSON.decode(response.responseText);
            var attributes = responseText.data;
            for (var i = 0; i < attributes.length; i++) {
                var skuAttr = attributes[i];
                var attributeOptions = attributes[i].attributeOptions;//启用的选项列表
                var attribute = skuAttr.attribute;
                var isSku = skuAttr.isSku;
                var isDesc = skuAttr.isDesc;
                var displayName = '';
                if (isSku == true) {
                    displayName = (skuAttr.displayName || skuAttr.code) + `(Sku属性Id:${skuAttr.id})`;
                } else if (isSku == false) {
                    displayName = (skuAttr.displayName || skuAttr.code) + `(非Sku属性Id:${skuAttr.id})`;
                } else if (isDesc == true) {
                    displayName = (skuAttr.displayName || skuAttr.code) + `(描述性属性Id:${skuAttr.id})`;
                }
                //使用属性id作为标识
                contentData.push({
                    key: attribute.id,
                    type: 'attribute',//无实际作用
                    valueType: attribute.valueType,
                    selectType: attribute.selectType,
                    attrOptions: attributeOptions ? attributeOptions : attribute.options,
                    required: skuAttr.required,
                    isDesc: skuAttr.isDesc,//是否为Design属性
                    isSku: skuAttr.isSku,//boolean
                    displayName: displayName,
                    path: path || 'args.context',//该属性在上下文中的路径
                    keyType: 'skuId',
                    keyTypeDisplay: '可配置属性Id',//用于分组展示title
                    code: skuAttr.code,
                    attributeInfo: skuAttr,
                    name: attribute.name,
                    id: attribute.id,
                    allowArgsToAttrs: allowArgsToAttrs,//是否允许转成attrs
                });
            }
        }
    })
    var contentData2 = [];
    if (enableCode) {
        contentData.map(function (item) {
            //使用Sku属性code作为标识
            var newData = Ext.clone(item);
            newData.key = item.code;
            newData.displayName = (item.attributeInfo.displayName || item.attributeInfo.attribute.name) + '(Sku属性code:' + item.code + ')';//显示的是属性id，Sku属性显示名称
            newData.keyType = 'skuCode';
            newData.keyTypeDisplay = '可配置属性Code';//用于分组展示title
            newData.path = 'attrs';//该属性在上下文中的路径
            newData.allowArgsToAttrs = false;//attrs不用处理
            contentData2.push(newData);
        });
        contentData = contentData.concat(contentData2);
    }

    if (filterFun) {
        contentData = contentData.filter(filterFun);
    }
    return contentData;
};

/**
 * 根据物料id来查找该物料的spu属性 ,现在物料上下文添加design属性
 */
JSBuildMaterialContentData = Ext.ux.util.BuilderMaterialContextData = function (mvtId, path, materialId) {
    var designAttr = [];
    if (mvtId) {
        var url = adminPath + `api/materialMvts/spuAttributeAttrs?mvtId=${mvtId}`;
    } else if (materialId) {
        var url = adminPath + `api/materialMvts/spuAttributeAttrs?materialId=${materialId}`;
    }
    designAttr = JSBuildMaterialDesignContentData(mvtId, path, materialId);
    var materialInfo = {};
    var contentData = [];
    JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
        var responseText = Ext.JSON.decode(response.responseText);
        materialInfo = responseText.data;
        for (var i in materialInfo) {
            //处理aaa.bbb的数据
            var prefixesArr = i.split('.');
            var prefixeStr = '';
            var key = prefixesArr.pop();
            prefixesArr.map(function (item) {
                prefixeStr += `["${item}"]`;
            });
            var attribute = materialInfo[i];
            var attrOptions = [];
            if (attribute.options && attribute.options.length > 0) {
                for (var j = 0; j < attribute.options.length; j++) {
                    attrOptions.push({
                        value: attribute.options[j].value,
                        id: attribute.options[j]?.value,
                        name: attribute.options[j].value,
                        displayName: attribute.options[j].value
                    });
                }
            }
            contentData.push({
                id: key,
                key: attribute.name, //Number
                type: 'rtType', //无
                valueType: attribute.valueType, //默认number
                selectType: attribute.selectType,//(默认'NON'),'SINGLE','MULTI'
                attrOptions: attrOptions,//[]
                required: attribute.required,//[]
                displayName: attribute.name + `（SPU属性Id：${attribute._id}）`,
                path: (path || 'attrs') + prefixeStr,//该属性在上下文中的路径
                attribute: attribute, //{}
                keyType: 'materialSpuName',
                keyTypeDisplay: '物料Spu属性',//用于分组展示title
                code: attribute.code,
                allowArgsToAttrs: false,//不允许转成attrs
                attributeInfo: {
                    attribute: attribute,
                    id: attribute._id,
                    displayName: attribute.name,
                    code: attribute.code,
                },
                name: attribute.name
            })
        }
    })
    return contentData.concat(designAttr);

}

/**
 * 构建物料的design属性的上下文
 * @type {function(*, *, *): *[]}
 */
JSBuildMaterialDesignContentData = Ext.ux.util.BuilderMaterialContextData = function (mvtId, path, materialId) {
    var materialInfo = {};
    var contentData = [];
    if (mvtId) {
        var url = adminPath + `api/materialMvts/designAttributeAttrs?mvtId=${mvtId}`;
    } else if (materialId) {
        var url = adminPath + `api/materialMvts/designAttributeAttrs?materialId=${materialId}`;
    }
    JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
        var responseText = Ext.JSON.decode(response.responseText);
        materialInfo = responseText.data;
        for (var i in materialInfo) {
            //处理aaa.bbb的数据
            var prefixesArr = i.split('.');
            var prefixeStr = '';
            var key = prefixesArr.pop();
            prefixesArr.map(function (item) {
                prefixeStr += `["${item}"]`;
            });
            var attribute = materialInfo[i];
            var attrOptions = [];
            if (attribute.options && attribute.options.length > 0) {
                for (var j = 0; j < attribute.options.length; j++) {
                    attrOptions.push({
                        value: attribute.options[j].value,
                        id: attribute.options[j]?.value,
                        name: attribute.options[j].value,
                        displayName: attribute.options[j].value
                    });
                }
            }
            contentData.push({
                id: key,
                key: attribute.name, //Number
                type: 'rtType', //无
                valueType: attribute.valueType, //默认number
                selectType: attribute.selectType,//(默认'NON'),'SINGLE','MULTI'
                attrOptions: attrOptions,//[]
                required: attribute.required,//[]
                displayName: attribute.name + `（Design属性Id：${attribute._id}）`,
                path: (path || 'attrs') + prefixeStr,//该属性在上下文中的路径
                attribute: attribute, //{}
                keyType: 'materialDesignName',
                keyTypeDisplay: '物料Design属性',//用于分组展示title
                code: attribute.code,
                allowArgsToAttrs: false,//不允许转成attrs
                attributeInfo: {
                    attribute: attribute,
                    id: attribute._id,
                    displayName: attribute.name,
                    code: attribute.code,
                },
                name: attribute.name
            });
        }
    })
    return contentData;

}

/**
 * 添加额外上下文信息
 * @param contextData 上下文变量数组
 * @param path 上下文路径
 * @constructor
 */
JSAddExtraContextData = Ext.ux.util.AddExtraContextData = function (contentData, path = 'args.context') {
    var qty = {
        key: 'qty',
        type: 'other',
        keyType: 'skuId',
        valueType: 'Number',
        selectType: 'NON',
        attrOptions: [],
        required: true,
        displayName: 'qty',
        path: path,//该属性在上下文中的路径
        attributeInfo: {
            attribute: {},
            id: 'qty',
            displayName: 'qty',
            code: 'qty'
        },
        id: 'qty',
        code: 'qty',
        allowArgsToAttrs: false,
    };
    contentData.push(qty);

    contentData.push({
        key: 'qty',
        type: 'code',
        keyType: 'skuCode',
        valueType: 'Number',
        selectType: 'NON',
        attrOptions: [],
        required: true,
        displayName: 'qty',
        path: path,//该属性在上下文中的路径,
        attributeInfo: {
            attribute: {},
            id: 'qty',
            displayName: 'qty',
            code: 'qty'
        },
        id: 'qty',
        code: 'qty',
        allowArgsToAttrs: false,
    });
    return contentData;
}

/**
 * 创建RtType的上下文.,这个方法没处理嵌套层级的数据即aa.bb.cc,只能取到单层结构，不要使用
 * @param productId 可配置产品id
 * @param path 上下文路径
 * @param filterFun 对数据的自定义过滤方法
 * @param enableCode 是否启用code数据
 * @param allowArgsToAttrs 是否转换args To Attrs
 * @param specialUrl rtType有好几个接口，pageConfig的rtType,jobConfig用的rtType，普通rtType,
 * @type {Ext.ux.util.TriggerShow}
 */
JSBuildRtTypeContentData = Ext.ux.util.BuildRtTypeContentData = function (rtTypeId, path, filterFun, enableCode = true, allowArgsToAttrs = false, specialUrl) {
    var contentData = [];
    var url = specialUrl || adminPath + 'api/rtTypes/' + rtTypeId + '/rtAttributeDefs';
    JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
        var responseText = Ext.JSON.decode(response.responseText);
        var attributes = responseText.data;
        for (var i = 0; i < attributes.length; i++) {
            var attribute = attributes[i];
            var attrOptions = [];
            for (var j = 0; j < attribute.options.length; j++) {
                attrOptions.push({
                    value: attribute.options[j].value,
                    id: attribute.options[j]?.value,
                    name: attribute.options[j].value,
                    displayName: attribute.options[j].value
                });
            }
            var attributeId = attribute.id || attribute._id;
            contentData.push({
                id: attributeId, //JSGetUUID()
                key: attribute.name, //Number
                type: 'rtType', //无
                valueType: attribute.valueType, //默认number
                selectType: attribute.selectType,//(默认'NON'),'SINGLE','MULTI'
                attrOptions: attrOptions,//[]
                required: attribute.required,//[]
                displayName: attribute.name,
                keyType: 'rtAttributeName',
                keyTypeDisplay: '上下文',//用于分组展示title
                path: path || 'args.context',//该属性在上下文中的路径  //args.context.page.width
                attribute: attribute, //{}
                code: attribute.code,
                allowArgsToAttrs: allowArgsToAttrs,//不允许转成attrs
                attributeInfo: {
                    id: attributeId,
                    displayName: attribute.name,
                    code: attribute.code,
                    attribute: attribute
                },
                name: attribute.name
            })
        }
    })
    return contentData;
};
/**
 *根据上下文store构建模板树状上下文数据
 * @param store
 */
JSBuildContentTemplateTreeDate = Ext.ux.util.buildContentTemplateTreeDate = function (store) {
    var me = this;
    var contentTemplate = {};
    var builderObject = function (path, object) {
        var index = path.indexOf('.');
        if (index > 0) {
            var str = path.slice(0, index);
            var otherStr = path.slice(index + 1);
            object[str] = object[str] || {};
            arguments.callee(otherStr, object[str]);
        } else {
            object[path] = object[path] || null;
        }
    };
    store.data.items.forEach(function (item) {
        var path = item.raw.path;
        path = path + '.' + item.raw.key;
        builderObject(path, contentTemplate);
    });
    return contentTemplate;
};


/**
 * 转换特殊字符，让文本可以在html显示
 * @type {function(*): *}
 */
JSTransformHtml = Ext.ux.util.transformHtml = function (str) {
    if (str) {
        str = str.toString();
        str = str.replaceAll('\"', '&quot;');
        str = str.replaceAll('<', '&lt;');
        str = str.replaceAll('>', '&gt;');
    }
    return str
}

/**
 * 接口返回的是文件流,获取到的是url的也用该方法进行处理
 * @param fileUrl
 * @param fileName
 * @param mimeType 指定文件类型，不传则自行判断
 * @param onSuccess 成功回调
 *
 */
JSDownload = Ext.ux.util.Download = function (fileUrl, fileName, mimeType, onSuccess) {
    var x = new XMLHttpRequest();
    fileUrl = fileUrl;
    //为了拿最新的文件内容，添加一个随机数值，使url取新的文件内容
    fileUrl = JSSetUrlParams(fileUrl, 'time', new Date().getTime())
    x.open("GET", fileUrl, true);
    x.setRequestHeader('Access-Control-Allow-Origin', '*');
    x.setRequestHeader('Authorization', 'Bearer ' + Ext.util.Cookies.get('token'));
    x.responseType = 'blob';
    JSSetLoading(true);
    x.onload = function (e) {
        if (x.status === 200) {
            const blob = new Blob([x.response], {type: mimeType || x.response.type});
            var url = window.URL.createObjectURL(blob)
            //window.URL.revokeObjectURL(url)
            var a = document.createElement('a');
            a.href = url;
            a.download = fileName
            a.click()
            JSShowNotification({
                type: 'success',
                title: '数据导出成功!',
                callback: onSuccess || Ext.emptyFn // 调用成功回调
            })
        } else {
            const reader = new FileReader();
            // 定义FileReader的加载事件处理函数
            reader.onload = function (event) {
                // event.target.result 包含读取的数据，可以根据需要进行处理
                var responseText = Ext.JSON.decode(event.target.result);
                JSShowNotification({
                    type: 'error',
                    title: '错误信息',
                    text: responseText?.data?.message
                })
            };
            // 开始读取Blob内容
            reader.readAsText(x.response); // 以文本形式读取，也可以用readAsDataURL等方法根据实际需要读取
        }
        JSSetLoading(false);
    }
    x.send();
}


/**
 * 重写了alert方法，固定添加一行的高度
 * @param title
 * @param msg
 * @param fu
 * @param scope
 * @returns {Ext.Component}
 */
JSDiyAlert = Ext.Msg.alert = function (title, msg, fu, scope) {
    var msgDiv = document.createElement("div");
    /*
        msg = JSTransformHtml(msg);
    */
    msgDiv.id = "msgDivId";
    msgDiv.style.position = "absolute";
    msgDiv.style.margin = '5px'
    msgDiv.style.maxWidth = '600px';
    msgDiv.style.visibility = 'hidden';
    msgDiv.innerText = msg;
    document.body.appendChild(msgDiv);
    Ext.Msg.diyAlertWin?.close();
    var win = Ext.create('Ext.window.Window', {
        layout: 'fit',
        maxWidth: 600,
        minWidth: 250,
        maxHeight: 650,
        modal: true,
        title: title,
        msg: msg,
        border: false,
        autoScroll: true,
        items: [
            {
                xtype: 'component',
                /*
                                html: msg,
                */
                margin: '10 0 5 5',
                autoScroll: true,
                height: msgDiv.clientHeight + 15,//算了，都加多一行
                /*
                                value: msg,
                */
                listeners: {
                    afterrender: function () {
                        var component = this;
                        component.el.dom.innerText = msg;
                    }
                }
            }
        ],
        bbar: {
            ui: 'footer',
            dock: 'bottom',
            layout: {
                pack: 'center'
            },
            items: [
                {
                    xtype: 'button',
                    itemId: 'confirm',
                    width: 80,
                    text: i18n.getKey('confirm'),
                    handler: function () {
                        fu?.bind(scope)();
                        win.close();
                    }
                }
            ]
        }
    }).show();
    /*    document.body.removeChild(msgDiv);*/
    Ext.Msg.diyAlertWin = win;
    return win;
}
/**
 *  根据一个数值生成ul列表
 *   ulStyle 'list-style-position: inside; list-style-type: decimal;margin: 5px 25px;'
 *   liStyle ''
 *  @param arr
 */
JSCreateListDom = Ext.ux.util.CreateListDom = function (arr, ulStyle, liStyle) {
    var tpl = new Ext.XTemplate(
        `<ul style="padding-inline-start: inherit;${ulStyle};">`,
        '<tpl for="data">',
        `<li style="${liStyle}">{.}</li>`,
        '</tpl>',
        '</ul>'
    );
    var str = tpl.apply({
        data: arr
    });
    return str;

}
/**
 * 使用物料的bom结构图等一些接口返回的SVG数据，并展示
 * @type {Ext.ux.util.checkSVG}
 */
JSCheckBOMSVG = Ext.ux.util.checkSVG = function (url, title, jsonData) {
    //加载转换图片格式的库
    Ext.Loader.loadScript(path + 'js/common/controller/SaveSvgAsPng.js');//现在使用了这个方式加载js
    JSSetLoading(true);
    var div = document.createElement("div");
    div.style.visibility = 'hidden';
    div.id = JSGetUUID();
    var img = document.createElement("img");
    div.append(img);
    document.body.append(div);
    Ext.Ajax.request({
        url: url,
        method: 'POST',
        jsonData: jsonData || {},
        async: true,
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        success: function (response) {
            console.log(response);
            var SVGDate = response.responseText;
            var parser = new DOMParser();
            var blob = new Blob([SVGDate], {
                type: 'image/svg+xml'
            });
            var xmlDoc = parser.parseFromString(SVGDate, 'image/svg+xml');
            var src = window.URL.createObjectURL(blob);
            var svgDom = xmlDoc.getElementsByTagName('svg')[0];
            img.src = src;
            Ext.create('Ext.ux.window.ImageViewer', {
                imageSrc: src,
                actionItem: div.id,
                winConfig: {
                    title: title,
                    tbar: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('download') + 'PNG',
                            iconCls: 'icon_export',
                            handler: function (btn) {
                                window.saveSvgAsPng(svgDom, title);
                            }
                        },
                        {
                            xtype: 'button',
                            text: i18n.getKey('download') + 'SVG',
                            iconCls: 'icon_export',
                            handler: function (btn) {
                                window.saveSvg(svgDom, title);
                            }
                        }
                    ]
                },
                viewerConfig: null,
            });
            img.addEventListener("load", function () {
                img.click();
            }, false);
        },
        failure: function (response) {
            var responseMessage = Ext.JSON.decode(response.responseText);
            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
        },
        callback: function () {
            JSSetLoading(false);
        }
    });
}

/**
 * 不使用原生的toFIxed方法，旧的在四拾伍入时有问题
 * @param num 带处理数值
 * @param m 保留位数
 */
JSToFixed = Ext.ux.util.toFixed = function (num, m) {
    num = Number(num);
    var des = Math.round(Math.pow(10, m) * num) / Math.pow(10, m);
    return des;
}

/**
 * 复制文本到剪切板中
 * @type {Ext.ux.util.copyText}
 */
JSCopyText = Ext.ux.util.copyText = function (content, isPrompt = true) {
    const input = document.createElement('input');
    document.body.appendChild(input);
    input.setAttribute('value', content);
    input.select();
    if (document.execCommand('copy')) {
        document.execCommand('copy');
        if (isPrompt) {
            JSDiyAlert(i18n.getKey('prompt'), '复制成功');
        }
    }
    document.body.removeChild(input);
    /*
    剪切板的权限有问题,暂时先用旧的方式,需要安全环境下才能执行
       navigator.clipboard.writeText(content).then(function () {

       })*/
}

/**
 * 添加滚动条控制
 */
JSScrollBarControl = Ext.ux.util.scrollBarControl = function (container) {
    container.scrollData = {
        left: 0,
        top: 0
    };
    container.on('afterrender', function () {
        var container = this;
        container.addEvents({
            "scroll": true//监听滚动条事件
        });
        //代理监听内部body的滚动条事件，渲染后才有body
        container.relayEvents(container.body.el, ['scroll']);
    });
    container.on('scroll', function () {
        var container = this;
        container.scrollData = container.body.getScroll();
    });
    container.on('afterLayout', function () {
        var container = this;
        container.body.setScrollTop(container.scrollData.top);
    });
}

/**
 * 登录弹窗
 * @type {Ext.ux.util.JSGetTakeTime}
 */
JSUserLogin = Ext.ux.util.userLogin = function () {
    var tabs = top.Ext.getCmp('tabs');
    var showWin = function () {
        var loginWin = Ext.getCmp('loginWin');
        if (Ext.isEmpty(loginWin)) {
            loginWin = new Ext.window.Window({
                id: 'loginWin',
                closable: false,
                title: '登录' + websiteName,
                modal: true,
                width: 320,
                height: 220,
                layout: 'fit',
                items: [Ext.create('CGP.login.view.Login', {
                    bodyStyle: {
                        padding: '10px 10px'
                    },
                    header: false,
                    reLoad: tabs?.ownerCt ? false : true,
                })]
            });
        }
        loginWin.show();
    }
    if (tabs && tabs.ownerCt) {
        //在子iframe中
        Ext.Msg.alert(i18n.getKey('prompt'), '登录凭证无效，请重新登录！', function callback() {
            showWin();
        });
    } else {
        //在index.html
        //等待网络请求,文件加载完
        setTimeout(function () {
            showWin();
        }, 1500);
    }
}
/**
 * 重写Ext中最基本的几个方法
 * @constructor
 */
JSOverWriteExt = function () {
    /**
     * 重写别名创建组件的方法,输出出错组件名
     * @param name
     * @param config
     * @returns {{isComponent}|{}|Ext.Class|*}
     */
    Ext.widget = function (name, config) {
        var xtype = name,
            alias, className, T, load;
        if (typeof xtype != 'string') {
            config = name;
            xtype = config.xtype;
        } else {
            config = config || {};
        }
        if (config.isComponent) {
            return config;
        }
        alias = 'widget.' + xtype;
        className = Ext.ClassManager.getNameByAlias(alias);
        if (!className) {
            load = true;
        }
        if (Ext.isEmpty(className)) {
            console.log('出错的组件名:' + xtype);
        }
        T = Ext.ClassManager.get(className);
        if (load || !T) {
            return Ext.ClassManager.instantiateByAlias(alias, config);
        }
        return new T(config);
    }
}
/**
 * 光标处插入文本
 * myField dom元素
 * myValue 具体文本
 */
JSInsertAtCursor = function (myField, myValue) {
    //IE 浏览器
    if (document.selection) {
        myField.focus();
        sel = document.selection.createRange();
        sel.text = myValue;
        sel.select();
    }
    //FireFox、Chrome等
    else if (myField.selectionStart || myField.selectionStart == '0') {
        var startPos = myField.selectionStart;
        var endPos = myField.selectionEnd;

        // 保存滚动条
        var restoreTop = myField.scrollTop;
        myField.value = myField.value.substring(0, startPos) + myValue + myField.value.substring(endPos, myField.value.length);

        if (restoreTop > 0) {
            myField.scrollTop = restoreTop;
        }
        myField.focus();
        myField.selectionStart = startPos + myValue.length;
        myField.selectionEnd = startPos + myValue.length;
    } else {
        myField.value += myValue;
        myField.focus();
    }
}


/**
 * 获取到指定网站，指定状态的网站配置,以配置文件为准，改方法在main文件中执行
 * @type {Ext.ux.util.getWebsiteConfig}
 * @param website productLibrary qpson qp_ecommerce qp_ecommerce_v2 manufacture_synergy_center
 * @param status 是否正式后台stage release
 * @param async 是否同步
 */
JSGetWebsiteConfig = Ext.ux.util.getWebsiteConfig = function (website, status, async) {
    var url = adminPath + 'api/webSiteConfigs' +
        '?page=1&start=0&limit=25' +
        '&filter=' + Ext.JSON.encode(
            [{
                name: 'website',
                value: website,
                type: 'string'
            }, {
                name: 'status',
                value: status,
                type: 'string'
            }]);
    var result = [];
    //如果已经有了对应的配置了,就把已有配置复制到新的iframe中
    window.isGlobalKeys = [];
    if (top.window.websiteConfig) {
        window['websiteConfig'] = top.window.websiteConfig;
        if (top.window.isGlobalKeys) {
            window.isGlobalKeys = top.window.isGlobalKeys;
            window.isGlobalKeys.map(function (key) {
                if (Ext.isEmpty(window[key])) {
                    window[key] = window.websiteConfig[key];
                }
            })
        }
    } else if (website && status) {
        JSAjaxRequest(url, 'GET', async, null, false, function (require, success, response) {
            try {
                var responseText = Ext.JSON.decode(response.responseText);
            } catch (e) {
                console.warn('网站配置转JSON错误');
            }
            if (responseText.success) {
                result = responseText.data.content;
                var obj = {};
                if (window.location.origin.indexOf('localhost') != -1) {
                    var location = {
                        origin: 'https://dev-sz-qpson-nginx.qppdev.com'
                    }
                } else {
                    location = window.location;
                }
                //转换类型
                result.map(function (item) {

                    if (item.valueType == 'string') {
                        //只有string类型进行替换location
                        var val = (new Ext.Template(item.value)).apply({
                            location: location
                        });
                        obj[item.key] = val;
                    } else if (item.valueType == 'array') {
                        obj[item.key] = Ext.JSON.decode(item.value);
                    } else if (item.valueType == 'boolean') {
                        obj[item.key] = item.value == 'true' ? true : false;
                    } else if (item.valueType == 'object') {
                        obj[item.key] = Ext.JSON.decode(item.value);
                    }
                });
                //加到全局上,如果有，就用原来的，没有就添加
                result.map(function (item) {
                    if (item.isGlobal == true) {
                        if (Ext.isEmpty(window[item.key])) {
                            window[item.key] = obj[item.key];
                            window.isGlobalKeys.push(item.key);
                        } else {
                            console.log('config:' + window[item.key] + ';' + 'web:' + obj[item.key] + '不一致');
                        }
                    }
                });
                window.websiteConfig = obj;
            }
        });
    }
}

//是否为正式环境,70,73默认是stage,然后正式的才有stage和production
JSWebsiteIsStage = Ext.ux.util.isStage = function () {
    // production表示正式环境
    return top.websiteMode == 'Production';
};
//是否为测试网站,即不是正式网站,和正式网站的stage
JSWebsiteIsTest = Ext.ux.util.JSWebsiteIsTest = function () {
    //优先判断是否在测试网站中
    var isValid = false;
    for (var i = 0; i < window.stageWebsites.length; i++) {
        if (adminPath.includes(window.stageWebsites[i])) {
            isValid = true;
        }
    }
    //然后判断是否在测试环境中
    return isValid;
}


function getWebsiteMode() {
    top.websiteMode = '';
    var requestConfig = {
        url: adminPath + 'api/applicationMode',
        method: 'GET',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        async: false,
        success: function (response) {
            var responseMessage = Ext.JSON.decode(response.responseText);
            if (responseMessage.success) {
                var resp = Ext.JSON.decode(response.responseText);
                top.websiteMode = resp.data;
            } else {
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        }
    };
    Ext.Ajax.request(requestConfig);
    return top.websiteMode;
}

/**
 * 转换日期对象为指定格式的字符串
 * 2022-11-09T00:00:00.0000000+08:00
 * @type {function(*): string}
 */
JSFormatTime = Ext.ux.util.FormatTime = function (time) {
    //2022-11-09T00:00:00.0000000+08:00
    var time1 = Ext.Date.format(time, 'Y-m-d');
    var time2 = Ext.Date.format(time, 'H:i:s');
    var time3 = time.getMilliseconds();
    time3 = (time3 + '').padStart(4, '0');
    time3 = time3.padEnd(7, '0');
    return `${time1}T${time2}.${time3}+08:00`;
}
/**
 * 浮动弹窗显示指定产品的上下文信息
 * @type {Ext.ux.util.showProductContext}
 */
JSShowProductContext = Ext.ux.util.showProductContext = function (productId = 133829, mvtId) {
    var contextData = JSBuildProductContentData(productId, 'args.context');
    if (mvtId) {
        var materialContextData = JSBuildMaterialContentData(mvtId, 'materialAttrs');
        contextData = contextData.concat(materialContextData);
    }
    var contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contextStore',
        data: contextData
    });
    var mainController = Ext.create('CGP.common.conditionv2.controller.MainController', {
        contextStore: contextStore
    });
    var treeStore = mainController.buildTreeStore('root', productId + '_treeContextStore')
    var win = Ext.getCmp(productId + '_context_win')
        || Ext.create('Ext.window.Window', {
            modal: false,
            constrain: true,
            minHeight: 75,
            title: `产品(${productId})上下文<font color="black">(不适用属性映射)</font>`,
            width: 350,
            closable: true,
            id: productId + '_context_win',
            layout: {
                type: 'hbox',
                align: 'middle',
                pack: 'center'
            },
            items: [{
                xtype: 'jsonpathtreecombo',
                emptyText: '选择上下文显示具体格式',
                padding: 0,
                margin: '5 5',
                flex: 1,
                allowBlank: true,
                multiselect: false,
                matchFieldWidth: false,
                itemId: 'context',
                store: treeStore,
            }, {
                xtype: 'button',
                text: '复制',
                margin: '5 5',
                handler: function (btn) {

                    var context = btn.ownerCt.getComponent('context');
                    var str = context.getValue();
                    JSCopyText(str, false);
                    var icon = btn.ownerCt.getComponent('icon');
                    icon.show();
                    setTimeout(function () {
                        icon.hide();
                    }, 500);
                }
            }, {
                xtype: 'component',
                itemId: 'icon',
                hidden: true,
                html: `<div style="display: flex;align-items: center;width: 25px;height: 25px"><img src="${path + 'ClientLibs/extjs/resources/themes/images/shared/fam/accept.png'}"></div>`
            }]
        });
    win.show();
}

/**
 * 属性版本对接口url进行处理
 * 添加参数attributeVersionId用于指定属性版本
 * attributeVersionId存在进入页面的的url上,如xxx.html?attributeVersionId=xxxxxxxxxx
 * @type {Ext.ux.util.showProductContext}
 */
JSAjaxRequestForAttributeVersion = Ext.ux.util.ajaxRequestForAttributeVersion = function (url, method, async, jsonData, successMsg, callback, showMask, attributeVersionId) {
    attributeVersionId = attributeVersionId || (JSGetQueryString('attributeVersionId') || JSGetQueryString('versionedAttribute._id') || '');
    if (!Ext.isEmpty(attributeVersionId)) {
        url = Ext.urlAppend(url, Ext.String.format("{0}={1}", 'attributeVersionId', attributeVersionId));
        //处理属性版本的情况
        //添加对属性版本的处理
        //get请求，指定接口是暂时不需要添加
        if (method.toUpperCase() == 'GET') {
            //不需要加上filter的接口数据
            var notArr = [
                /configurable\/\d+\/skuProduct/,//暂时说不需要
                /configurable\/\d+\/skuProduct\/exclusive/,
                /products\/configurable\/\d+\/skuAttributesV2/,
                /api\/partnerproductpricingconfigs/,//暂时说不需要
                /api\/partnercostingconfigs/,//暂时说不需要
                /api\/partnerProductConfigs/,//暂时说不需要
            ];
            var isMatch = false;
            notArr.map(function (item) {
                if (item.test(url) == true) {
                    isMatch = true;
                }
            });
            if (isMatch == false) {//其他接口都加上filter
                var index = url.indexOf('filter');
                if (index != -1) {
                    url = decodeURIComponent(url);
                    var index2 = url.indexOf('}]');
                    url = url.slice(0, index2 + 1) + ',' + Ext.encode({
                        value: Number(attributeVersionId),
                        type: 'number',
                        name: 'versionedAttribute._id'
                    }) + url.slice(index2 + 1);
                } else {
                    url = Ext.urlAppend(url, Ext.String.format("{0}={1}", 'filter', Ext.encode([{
                        value: Number(attributeVersionId),
                        type: 'number',
                        name: 'versionedAttribute._id'
                    }])));
                }
            }
        }
        if (method.toUpperCase() == 'PUT' || method.toUpperCase() == 'POST') {
            //put POST请求
            if (jsonData) {
                jsonData.versionedAttribute = {
                    _id: Number(attributeVersionId),
                    clazz: 'com.qpp.cgp.domain.product.attribute.VersionedProductAttribute'
                }
            }
        }
    }
    //取上下文的接口特殊处理
    if (/configurable\/\d+\/skuAttrs/.test(url) ||
        /configurable\/\d+\/attributes/.test(url) ||
        /api\/attributeProfile/.test(url)) {
        var productBomConfigId = JSGetQueryString('productBomConfigId') || '';//产品bom配置版本
        if (productBomConfigId) {
            url = Ext.urlAppend(url, Ext.String.format("{0}={1}", 'bomId', productBomConfigId));
        }
    }
    JSAjaxRequest(url, method, async, jsonData, successMsg, callback, showMask);
}
/**
 * expression 待测试表达式
 * contentStore 上下文变量
 * @type {function(*, *): {isValid: string, errorInfo: string}}
 */
JSValidExpression = Ext.ux.util.ajaxRequestForAttributeVersion = function (expression, contentStore) {
    var str = expression;
    var validateContent = function (str) {
        var me = this;
        var isValid = true;
        var contentAttributeStore = contentStore;
        var arr = [];
        //测试数据
        //attrs["xxxxxxxx"]["1211111"]+args.context[123123][asdfasfda][xsafas]+
        // args.context[sdafdasf2]+[sdfdasf3]+profileValues['web_page_Profie']['P_Stock']['Value'] == "270克藍芯纸"+
        //profileValues['web_page_Profie']['P_Stock3']['Value'] == "270克藍芯纸"
        var matchArr = [];
        matchArr = str.match(/args.context((\[.*?\])|(\..*))*/g) || [];
        matchArr.map(function (item) {
            var resultArr = item.match(/(?<=\[).*?(?=\])/g) || [];
            var result = resultArr.pop();
            result ? arr.push(result) : null;
        });
        matchArr = [];
        matchArr = str.match(/attrs((\[.*?\])|(\..*))*/g) || [];
        matchArr.map(function (item) {
            var resultArr = item.match(/(?<=\[).*?(?=\])/g) || [];
            var result = resultArr.pop();
            result ? arr.push(result) : null;
        });
        matchArr = [];
        matchArr = str.match(/profileValues((\[.*?\])|(\..*))*/g) || [];
        matchArr.map(function (item) {
            var resultArr = item.match(/(?<=\[).*?(?=\])/g) || [];
            var result = resultArr[resultArr.length - 2];//取倒数第二个
            result ? arr.push(result) : null;
        });
        //序列化，反序列号去空数据

        arr = arr.filter((s) => {
            return s && s.trim();
        });
        var notFindArr = [];
        //去掉重复值
        arr = Array.from(new Set(arr));
        arr.map(function (item) {
            try {
                var arr = item.match(/(?<=\").*(?=\")/g);
                arr ? arr : arr = item.match(/(?<=\').*(?=\')/g);
                var result = contentAttributeStore.findRecord('key', arr[0]);
                if (!result) {
                    notFindArr.push(item);
                }
            } catch (e) {
                console.warn(item + '缺失')
            }
        });
        if (notFindArr.length > 0) {
            isValid = false;
            var result = JSBuildTableData(notFindArr, 2);
            JSDiyAlert('提示', '以下上下文属性不存在:\n' + result);
        }
        return isValid;
    };
    var isValid = true;
    if (str) {
        try {
            var data = str;
            //isContained,equal必须有，作为eval的上下文
            var isContained = Ext.emptyFn;
            var equal = Ext.emptyFn;
            var attrs = {};
            eval(data);
            isValid = true;
        } catch (e) {
            isValid = false;
            Ext.Msg.alert(i18n.getKey('prompt'), e);
        }
        if (isValid && validateContent(data) == false) {
            isValid = false;
        }
    }
    return isValid;
}
/**
 * 重写事件封装方法,输出事件名
 */
JSLogEventName = Ext.ux.util.logEventName = function () {
    //是否输出事件名称
    top.Ext.logEventName = false;
    if (top.Ext.logEventName) {
        var old = Ext.EventManager.createListenerWrap;
        var excludeEventName = ['mouseover', 'mousemove', 'mouseout', 'mouseenter', 'mouseleave', 'mouseup', 'mousedown', 'itemmouseleave', 'itemmouseenter', 'move'];
        //这是对dom基础事件进行封装
        Ext.EventManager.createListenerWrap = function (...args) {
            // 在函数体前执行你的前缀操作
            var name = null;
            var fun = function (...args) {
                name = args[1];
                // 执行原始的函数
                return old.apply(this, args);
            }(...args);
            var oldFun = fun;
            if (Ext.Array.contains(excludeEventName, name)) {
                name = '';
            }
            return function (...args) {
                name ? console.log(name) : '';
                // 执行原始的函数
                return oldFun.apply(this, args);
            };
        }
    }
}
/**
 * fieldSet添加修改标识
 */
JSFieldSetAddModifyInfo = function (data, tipInfoArr = ['属性修改影响了该配置']) {
    var me = this;
    if (!Ext.Object.isEmpty(data)) {
        if (me.legend) {
            var modifyInfo = me.legend.getComponent('modifyInfo');
            if (modifyInfo) {
                modifyInfo.show();
            } else {
                me.legend.add({
                    xtype: 'button',
                    margin: '-2 0 0 0',
                    height: 22,
                    width: 22,
                    tooltip: JSFormatModifyTipInfo(tipInfoArr),
                    componentCls: 'btnOnlyIcon',
                    itemId: 'modifyInfo',
                    style: {
                        'vertical-align': 'baseline'
                    },
                    iconCls: 'icon_modify_tipInfo_show',
                });

            }
        }
    } else {
        me.legend?.getComponent('modifyInfo')?.hide();
    }
};
/**
 * field添加修改标识
 */
JSFieldAddModifyInfo = function (data, tipInfoArr) {
    var me = this;
    var el = this.el?.query('.modify_tag')[0];
    var tipInfo = JSFormatModifyTipInfo(tipInfoArr);
    if (!Ext.Object.isEmpty(data)) {
        if (el) {
            el.setAttribute('data-qtip', tipInfo);
        } else {
            var img = `<td style="width:21px;"><img role="button" alt="" src="" class="modify_tag icon_modify_tipInfo_show" data-qtip="${tipInfo}" /></td>`;
            me.labelEl.dom.innerHTML += img;
        }
    } else {
        if (el) {
            me.labelEl.dom.removeChild(el);
        }
    }
};
/**
 * fieldContainer添加修改标识
 */
JSFieldContainerAddModifyInfo = function (data, tipInfoArr) {
    var me = this;
    var el = this?.labelEl?.query('.modify_tag')[0];
    var tipInfo = JSFormatModifyTipInfo(tipInfoArr)
    if (!Ext.Object.isEmpty(data)) {
        if (el) {
            el.setAttribute('data-qtip', 'newTipInfo');
        } else {
            var img = `<td style="width:21px;"><img role="button" alt="" src="" class="modify_tag icon_modify_tipInfo_show" data-qtip="${tipInfo}" /></td>`;
            me.labelEl.dom.innerHTML += img;
        }
    } else {
        if (el) {
            me.labelEl.dom.removeChild(el);
        }
    }
};
JSTabAddModifyInfo = function (data, tipInfoArr) {
    if (!Ext.Object.isEmpty(data)) {
        this.tab.setIconCls('icon_modify_tipInfo_show');
        this.tab.setTooltip(JSFormatModifyTipInfo(tipInfoArr));
    } else {
        this.tab.setIconCls('icon_modify_tipInfo_hide');
        this.tab.setTooltip('');
        this.tab.removeCls('x-tab-default-icon-text-left');
    }
}
/**
 * 为panel添加修改提示信息
 * @param data
 * @param tipInfoArr
 * @constructor
 */
JSPanelAddModifyInfo = function (data, tipInfoArr) {
    var panel = this;
    if (panel._grid) {
        panel = panel._grid;
    }
    var toolbar = panel?.getDockedItems('toolbar[dock="top"]')[0];
    if (toolbar) {
        var button = toolbar.getComponent('modifyInfo');
        if (!Ext.Object.isEmpty(data)) {
            if (button) {
                button.show();
            } else {
                toolbar.add({
                    xtype: 'button',
                    itemId: 'modifyInfo',
                    componentCls: 'btnOnlyIconV2',
                    iconCls: 'icon_modify_tipInfo_show',
                    tooltip: JSFormatModifyTipInfo(tipInfoArr)
                })
            }
        } else {
            button?.hide();
        }
    }

}
/**
 *
 * @param configId
 * @param type attributeMapping  materialMapping
 * @param type refresh  是否使用本地的数据
 * * @constructor
 */
JSGetModifyInfo = function (configId, type, refresh = false) {
    var url = '';
    var result = {};
    refresh = true;//没次都取新的
    if (window.modifyInfo && window.modifyInfo[configId] && refresh == false) {
        result = window.modifyInfo[configId];
    } else {
        if (type == 'attributeMapping') {
            url = adminPath + 'api/configConflictRecords/productAttributeMappings/' + configId;
            JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    result = responseText.data || {};
                }
            });
        } else if (type == 'materialMapping') {
            url = adminPath + 'api/configConflictRecords/materialMappingDTOConfigs/' + configId;
            JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    result = responseText.data || {};
                }
            });
        }
        //所有修改信息放到这里面
        window.modifyInfo = window.modifyInfo || {};
        window.modifyInfo[configId] = result;
    }
    return result;
}
/**
 * 根据修改信息组成提示信息
 * @param data
 * @returns {unknown[]}
 * @constructor
 */
JSBuildModifyTipInfo = function (data) {
    var result = {};
    JSObjectEachItem(data, function (data, key) {
        if (key == 'skuAttributeCode') {
            result[data['skuAttributeId']] = `Sku属性(${data['skuAttributeId']}):` + data['skuAttributeCode'] + ',';
            if (data['attrOperate'] == 'MODIFY') {
                var optionIds = [];
                data.deleteOptions.map(function (item) {
                    optionIds.push(item.id || item._id);
                });
                result[data['skuAttributeId']] += `以下选项:${optionIds.toString()}被删除;`
            }
            if (data['attrOperate'] == 'DELETE') {
                result[data['skuAttributeId']] += `被删除;`;
            }
        }
    });

    return Object.values(result);
}
/**
 * 格式化提示信息
 * @param arr
 * @returns {*|string}
 * @constructor
 */
JSFormatModifyTipInfo = function (arr) {
    var result = '';
    var tpl = new Ext.XTemplate([
        '<div >',
        '<tpl for="data">',
        '<p>{#}.{.}</p>',
        '</tpl>',
        '</div>'
    ]);
    result = tpl.apply({
        data: arr
    });
    return (result);
};
/**
 * 以指定列数排列数据
 * @param arr
 * @param columns
 * @constructor
 */
JSBuildTableData = function (arr, columns = 1, splitArr) {
    var group = [];
    var index = 0;
    do {
        group.push(arr.slice(index, index + columns));
        index = index + columns;
    } while (index < arr.length);
    var str = '';
    for (var i = 0; i < group.length; i++) {
        var data = group[i];
        str += data.toString() + '\n';
        /*    str += new Ext.XTemplate(
                '<tr>',
                '<tpl for=".">',
                '<td style="flex:1">{[this.show(values)]}</td>',
                '</tpl>',
                '</tr>',
                {
                    show: function (v) {
                        return v;
                    }
                }
            ).apply(data);*/
    }
    return str;
}

/**
 * 根据地址对象信息，生成指定格式
 * addressObj:{
 *     "clazz": "com.qpp.cgp.domain.user.AddressBook",
 *     "countryCode2": "US",
 *     "state": "New York",
 *     "city": "New York",
 *     "suburb": "xxx",
 *     "streetAddress1": "666",
 *     "streetAddress2": "666",
 *     "postcode": "xxxooo",
 *     "firstName": "lee",
 *     "lastName": "levi",
 *     "gender": "M",
 *     "telephone": "110",
 *     "mobile": "110",
 *     "emailAddress": "levilee@qpp.com",
 *     "company": "xxx",
 *     "locationType": "HOUSE",
 *     "sortOrder": 6
 * }
 * 姓+名<BR> addr1 <BR> addr2 <BR> city + county + state + zip <BR> country <BR> phone <BR> email <BR> poBox <BR>
 * @param addressObj
 * @constructor
 */
JSBuildAddressInfo = function (addressObj) {
    var arr = [];
    if (addressObj.lastName || addressObj.firstName) {
        arr.push(`${addressObj.firstName || ''} ${addressObj.lastName || ''} `);
    }
    if (addressObj.streetAddress1) {
        arr.push(`${addressObj.streetAddress1}`);
    }
    if (addressObj.streetAddress2) {
        arr.push(`${addressObj.streetAddress2}`);
    }
    if (addressObj.city || addressObj.suburb || addressObj.state || addressObj.postcode) {
        arr.push(`${addressObj.city || ''} ${addressObj.suburb || ''} ${addressObj.state || ''} ${addressObj.postcode || ''}`);
    }
    if (addressObj.countryName || addressObj.countryCode2) {//其他系统传进去的地址信息有countryName
        arr.push(`${addressObj.countryName || addressObj.countryCode2}`);
    }
    if (addressObj.mobile) {
        arr.push(`${addressObj.mobile}`);
    }
    if (addressObj.emailAddress) {
        arr.push(`${addressObj.emailAddress}`);
    }
    return arr.join('<br>');
};
/**
 * 向指定iframe发生事件和数据
 * @param tabId Ext.getCmp('tabs')中获取到的各个tab的id，不会重复
 * @param data
 * @constructor
 */
JSSendFrameMessage = function (tabId = 'all', data) {
    //遍历所有iframe,群发消息
    for (var i = 0; i < top.window.frames.length; i++) {
        var childWindow = top.window.frames[i].window;
        childWindow.postMessage({
            targetIframeId: tabId,//如果是all,表示所有的iframe都是目标
            sourceIframeId: window.iframeId,
            data: data
        }, '*');
    }
}

JSShowNotification = function (modal) {
    const context = document.getElementsByTagName('body')[0];

    if (typeof window.stackBottomLeft === 'undefined') {
        window.stackBottomLeft = new PNotify.Stack({
            dir2: 'left',
            dir1: 'up',
            firstpos1: 25,
            firstpos2: 25,
            push: 'top',
            context: context,
            maxStrategy: 'close'
        });
    }

    // 如果存在当前通知，先关闭它
    if (window.currentNotification && typeof window.currentNotification.close === 'function') {
        window.currentNotification.close(); // 关闭当前通知
    }

    const opts = Ext.Object.merge({
        type: 'info',
        title: '通知',
        wordWrap: true, // 开启自动换行
        text: "",
        stack: window.stackBottomLeft,
        // 使用 `beforeClose` 回调来清除引用
        before_close: function () {
            window.currentNotification = null; // 清空引用
        }
    }, modal);

    // 创建新通知并保存引用
    window.currentNotification = PNotify.alert(opts);
}

/**
 * 对消息的处理
 * @constructor
 */
JSAddFrameMessageHandle = function (fun) {
    window.iframeMessageHandle = fun;
}

JSGetCopyComponent = function (comp, initConfig) {
    // 创建一个新组件，使用原组件的配置
    var config = Ext.apply(comp.initialConfig, Ext.Object.merge({
        maxHeight: '100%',
        height: '100%',
        margin: '0 0 0 0'
    }, initConfig)); // 获取初始配置

    // 尝试创建新组件
    try {
        return Ext.create(comp.$className, config); // 创建新组件;
    } catch (e) {
        console.error('Error creating component:', e);
        return null; // 或者抛出错误
    }
}

JSCreateToggleFullscreenWindowGrid = function (title, grid, initConfig) {
    var cloneGrid = JSGetCopyComponent(grid, initConfig)

    return Ext.create('Ext.window.Window', {
        layout: 'fit',
        modal: true,
        plain: true,
        constrain: true,
        autoScroll: true,
        maximizable: true,
        stateful: false,
        expandOnShow: true,
        title: i18n.getKey(title),
        width: '90%',
        height: '90%',
        closeAction: 'hide',
        items: [
            cloneGrid
        ],
    }).show();
}

/**
 * 复制树上一个节点，直接会在当前层级下生成一个新的相同节点
 * specialHandle 自定义处理逻辑
 */
JSCopyTreeNode = function (treePanel, record, specialHandle) {
    var parentNode = record.parentNode;
    treePanel.setLoading(true);
    var buildData = function (treeNode, result) {
        if (treeNode.hasChildNodes() == false) {//叶子节点,没有子节点
            result = Ext.clone(treeNode.raw);
            delete result.children;
        } else {//非叶子节点
            for (var i = 0; i < treeNode.childNodes.length; i++) {
                var item = treeNode.childNodes[i];
                var data = Ext.clone(item.raw);
                data.children = [];
                result.children.push(buildData(item, data));
            }
        }
        return result;
    };
    setTimeout(function () {
        var newNode = null;
        var data = Ext.clone(record.raw);
        data.children = [];
        newNode = buildData(record, data);
        //批量替换掉旧的_id
        JSObjectEachItem(newNode, function (data, i) {
            if (i == '_id') {
                data[i] = JSGetCommonKey(false);
            }
            if (specialHandle) {
                specialHandle(data, i);
            }
        });
        parentNode.appendChild(newNode);
        treePanel.expandAll();
        console.log(newNode);
        treePanel.setLoading(false);
    }, 100)

};

JSGetObjectValueByPath = function (obj, path) {
    // 将路径字符串拆分成数组
    const keys = path.split('.');
    // 使用reduce方法遍历对象，逐级访问属性直到获取最终值
    return keys.reduce((acc, key) => {
        // 如果acc为null或undefined，直接返回undefined
        if (acc == null) return null;
        // 否则，访问当前属性值
        return acc[key];
    }, obj);
};

/**
 * 根据path把值设置到指定的obj中
 * @param obj
 * @param path
 * @param value
 * @returns {*}
 * @constructor
 */
JSSetObjectValueByPath = function (obj, path, value) {
    // 将路径字符串拆分成数组
    const keys = path.split('.');
    // 使用reduce方法遍历对象，逐级访问属性直到获取最终值
    return keys.reduce((acc, key, currentIndex, arr) => {
        if (currentIndex == arr.length - 1) {
            acc[key] = value;
            return acc;
        }
        if (Ext.isEmpty(acc[key])) {
            acc[key] = {};
            return acc[key];
        } else {
            return acc[key];
        }
    }, obj);
};


//2025.9.2 dylan👇
/**
 * 对JSAjaxRequest方法的二次封装  应用场景: 默认无请求成功提醒 方便无感请求数据
 * @param {string} url - 接口请求路径
 * @param {object} otherConfig - 其他配置  //如 超时时间timeout: 600000
 * @returns {Array||object} 接口返回值
 */
JSGetQuery = Ext.ux.util.getQuery = function (url, otherConfig) {
    var data = [];

    JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
        if (success) {
            var responseText = Ext.JSON.decode(response.responseText);
            if (responseText.success) {
                data = responseText?.data?.content || responseText?.data;
            }
        }
    }, false, otherConfig);
    return data;
};


/**
 * 对JSAjaxRequest方法的二次封装  应用场景: grid中的删除功能
 * @param {string} url - 接口请求路径
 * @param {function} callBack - 回调方法   //如 删除后的store.load(), 应该在请求回调中使用
 * @param {object} otherConfig - 其他配置  //如 超时时间timeout: 600000
 */
JSDeleteQuery = Ext.ux.util.deleteQuery = function (url, callBack, otherConfig) {
    JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
        if (success) {
            var responseText = Ext.JSON.decode(response.responseText);
            if (responseText.success) {
                callBack && callBack();
            }
        }
    }, true, otherConfig)
};


/**
 * 对JSAjaxRequest方法的二次封装  应用场景: 编辑功能
 * @param {string} url - 接口请求路径
 * @param {object} jsonData - 请求体
 * @param {boolean} isEdit - 是否编辑(决定使用POST还是PUT)
 * @param {function} callBack - 回调方法   //如 编辑与新建后的store.load(), 应该在请求回调中使用
 * @param {boolean} hideMsg - 是否隐藏请求成功提示   //如果想自定义可以设置为false,在callBack回调中自定义提示
 * @param {object} otherConfig - 其他配置  //如 超时时间timeout: 600000
 */
JSAsyncEditQuery = Ext.ux.util.asyncEditQuery = function (url, jsonData, isEdit, callBack, hideMsg, otherConfig) {
    var method = isEdit ? 'PUT' : 'POST',
        successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

    JSAjaxRequest(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callBack, true, otherConfig);
};


/**
 * 获取过滤后的对象数组  应用场景: 本地查询过滤器
 * @param {Array} filters - 过滤条件数组  //与过滤器getQuery方法的返回值一样的格式
 * @param {Array} data - 原始数据数组  //一定要是从store完整数据中深拷贝出来的原始数据 因为过滤时会去除不符合条件的数据 用于为空条件时恢复完整数据
 * @returns {Array} 过滤后的对象数组
 */
JSGetFilteredValues = Ext.ux.util.getFilteredValues = function (filters, data) {
    if (!Array.isArray(data) || !Array.isArray(filters)) return [];

    return data.filter(item => {
        return filters.every(filter => {
            const {name, value, type, operator = 'exactMatch'} = filter;
            if (value === undefined) return true; // 没有值则不过滤

            // 支持嵌套属性访问
            const props = name.split('.');
            let current = item;
            for (const prop of props) {
                if (!current || typeof current !== 'object') return false;
                current = current[prop];
                if (current === undefined) return false;
            }

            // 如果指定类型但类型不匹配
            if (type && typeof current !== type) return false;

            // === 基于值类型处理 ===
            const valType = typeof value;
            const curType = typeof current;

            // ---- 1️⃣ boolean / number / bigint / null 直接比较 ----
            if (valType === 'boolean' || valType === 'number' || valType === 'bigint') {
                return current === value;
            }

            // ---- 2️⃣ null 或 undefined 处理 ----
            if (value === null) return current === null;
            if (value === undefined) return current === undefined;

            // ---- 3️⃣ 字符串类型匹配 ----
            if (valType === 'string') {
                // 全模糊匹配支持：%text%
                if (value.startsWith('%') && value.endsWith('%')) {
                    const searchText = value.slice(1, -1);
                    return String(current).includes(searchText);
                }

                // 特殊字符转义
                const escapedValue = value.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
                const regex = new RegExp(escapedValue, 'i'); // 忽略大小写匹配

                switch (operator) {
                    case 'exactMatch':
                        return String(current) === value;
                    case 'contains':
                        return regex.test(String(current));
                    case 'startsWith':
                        return String(current).toLowerCase().startsWith(value.toLowerCase());
                    case 'endsWith':
                        return String(current).toLowerCase().endsWith(value.toLowerCase());
                    default:
                        return regex.test(String(current));
                }
            }

            // ---- 4️⃣ 其他类型（对象、数组等） ----
            // 简单转换为字符串再匹配，兼容性保底方案
            const currentStr = JSON.stringify(current);
            const valStr = JSON.stringify(value);
            return currentStr === valStr;
        });
    });
};


/**
 * 向iframe外发送数据
 * @param {any} data - 需传递的数据(只能传递字符串,传递之前会把其转为string)
 */
JSPostIframeDataFn = Ext.ux.util.postIframeDataFn = function (data) {
    window.parent.postMessage(JSON.stringify(data), '*')
};


/**
 * 接收iframe信息
 * @param {string} overMessage - 超时提示词
 * @param {function} callBack - 回调(注: 如果有设置超时时间 要在回调中清除定时器)
 * @param {number} overTime - 超时时间(如果为空,表示不开启超时定时器)
 */
JSGetIframeInfoFn = Ext.ux.util.getIframeInfoFn = function (overMessage, callBack, overTime) {
    // 设置加载超时处理
    var loadTime = null;
    if (overTime) {
        loadTime = setTimeout(() => {
            JSSetLoading(false);
            Ext.Msg.alert('提示', overMessage, function () {
                location.reload();
            });
        }, overTime)
    }

    // 接收iframe传出数据
    window.addEventListener('message', (e) => {
        try {
            // 清理超时定时器
            callBack && callBack(e, loadTime);
        } catch (error) {
            console.log(error);
        }
    });
};


/**
 * 根据指定key判断数组对象是否重复 对数组对象去重
 * @param {array} array - 需去重数组
 * @param {string} key -  指定key //如 id
 * @param {Object} [options={}] - 配置选项
 * @param {Boolean} [options.deep=false] - 是否深度比较对象/数组
 * @param {String} [options.keep='first'] - 保留策略: 'first'|'last' //指定拿的是重复的第一个还是最后一个作为重复代表值
 * @returns {Array} - uniqueArray为 去重后数组  duplicateKeys记录了所有出现过重复的key
 */
JSDeduplicateByKey = Ext.ux.util.deduplicateByKey = function (array, key, options = {}) {
    function isComplexType(value) {
        return value !== null && typeof value === 'object';
    }

    const {
        deep = false,
        keep = 'first'
    } = options;

    const uniqueMap = new Map();
    const duplicateKeys = new Set();
    const result = [];

    array.forEach((item, index) => {
        const keyValue = item[key];
        const compareValue = deep && isComplexType(keyValue)
            ? JSON.stringify(keyValue)
            : keyValue;

        if (!uniqueMap.has(compareValue)) {
            uniqueMap.set(compareValue, {item, index});
            result.push(item);
        } else {
            duplicateKeys.add(compareValue);
            // 根据策略决定是否替换
            if (keep === 'last') {
                const existing = uniqueMap.get(compareValue);
                if (existing.index < index) {
                    result[result.indexOf(existing.item)] = item;
                    uniqueMap.set(compareValue, {item, index});
                }
            }
        }
    });

    return {
        uniqueArray: result,
        duplicateKeys: Array.from(duplicateKeys)
    };
};


/**
 * 创建字符串格式
 * @color string 字体颜色
 * @isBold boolean 是否加粗
 * @text string 文本
 * @fontSize number 文本大小
 * @isBlank boolean 是否过滤空格
 * @isUnderline boolean 是否加下划线
 */
JSCreateFont = Ext.ux.util.createFont = function (color, isBold, text, fontSize, isBlank, isUnderline) {
    var bold = isBold ? 'bold' : 'none',
        font = fontSize || 12,
        blankStyle = isBlank ? 'pre-wrap' : 'normal',
        underline = isUnderline ? 'underline' : 'none'
    ;
    return "<font " +
        "style= 'font-size:" + font + "px;" +
        "color:" + color + ";" +
        "font-weight:" + bold + ";" +
        "white-space:" + blankStyle + ";" +
        "text-decoration:" + underline +
        "'" + ">" + text + '</font>'
}


/**
 * 拷贝到剪贴板
 * @text string 拷贝内容
 */
JSCopyToClipboard = Ext.ux.util.copyToClipboard = function (text) {
    // 创建临时文本区域
    var tempInput = document.createElement("textarea");
    tempInput.value = text;
    document.body.appendChild(tempInput);

    // 选中文本并复制
    tempInput.select();
    document.execCommand("copy");

    // 删除临时文本区域
    document.body.removeChild(tempInput);
}


/**
 * 创建a标签
 * @text string 文本
 */
JSCreateHyperLink = Ext.ux.util.createHyperLink = function (text) {
    return `<a href="#" style="color: blue">${text || '查看'}</a>`
}


/**
 * 创建防抖函数
 * @fn function 函数
 * @wait number 等待时间
 * @immediate boolean 首次是否立即执行
 */
JSCreateDebounce = Ext.ux.util.createDebounce = function (fn, wait, immediate) {
    var handle;
    return function () {
        var context = this,
            args = arguments;

        if (handle) clearTimeout(handle);

        if (immediate) {
            var callNow = !handle;
            handle = setTimeout(function () {
                handle = null;
            }, wait);
            if (callNow) fn.apply(context, args);
        } else {
            handle = setTimeout(function () {
                fn.apply(context, args);
            }, wait);
        }
    };
}


/**
 * 控制遮罩层 与 显示文本
 * @param visible 显示隐藏组件
 * @param msg  loading中的内容 存在既显示
 */
JSSetLoading = Ext.ux.util.setLoading = function (visible, msg) {
    // 获取遮罩层计算的层级
    var newIndex = Ext.WindowManager.assignZIndices();
    var getGlobalMaskBox = function () {
        var maskTarget = this.globalMaskEl.maskTarget;
        if (maskTarget.dom === document.body) {
            return {
                height: Math.max(document.body.scrollHeight, Ext.dom.Element.getDocumentHeight()),
                width: Math.max(document.body.scrollWidth, document.documentElement.clientWidth),
                x: 0,
                y: 0
            };
        } else {
            return maskTarget.getBox();
        }
    };
    showModalMask = function (visible, msg) {
        var me = this,
            globalMaskEl = me.globalMaskEl,
            zIndex = newIndex + 1,
            viewSize,
            shim = me.maskShim;
        me.getGlobalMaskBox = me.getGlobalMaskBox || getGlobalMaskBox;
        if (visible == false && Ext.isEmpty(globalMaskEl)) {
            return;
        }
        if (!globalMaskEl) {
            if (Ext.isIE6) {
                shim = me.maskShim = Ext.getBody().createChild({
                    tag: 'iframe',
                    cls: Ext.baseCSSPrefix + 'shim ' + Ext.baseCSSPrefix + 'mask-shim',
                });
                shim.setVisibilityMode(Ext.Element.DISPLAY);
            }
            globalMaskEl = me.globalMaskEl = Ext.getBody().createChild({
                cls: Ext.baseCSSPrefix + 'mask',
                style: 'height:0;width:0'
            });
            globalMaskEl.setVisibilityMode(Ext.Element.DISPLAY);
            globalMaskEl.on('click', me._onMaskClick, me);
            var maskMsg = {
                html: '<div itemId="show-loading" class="x-mask-msg x-layer x-mask-msg-default x-border-box" ' +
                    'style="right: auto;z-index: ' + (newIndex + 1) + ';display: list-item;position: absolute;top:50%;left:50%;transform: translate(-50%, -50%)">' +
                    '<div class="x-mask-loading x-mask-msg-inner">' +
                    '<div itemId="change-text"  class="x-mask-msg-text">' +
                    'Loading...' +
                    '</div></div></div>',
            }
            me.maskMsg = Ext.getBody().createChild(maskMsg);
        }
        if (Ext.isEmpty(me.globalMaskEl)) {
            me.globalMaskEl = globalMaskEl;
        }
        me.globalMaskEl.maskTarget = globalMaskEl.maskTarget = Ext.getBody();
        viewSize = me.getGlobalMaskBox();
        if (shim) {
            shim.setStyle('zIndex', zIndex);
            shim.show();
            shim.setBox(viewSize);
        }
        // 控制loading显示
        var msgDiv = me.maskMsg;
        if (visible) {
            var msgText = me.maskMsg.query('[itemId=change-text]')[0];
            msgDiv.el.dom.style.display = 'block';
            msgText.innerHTML = msg || 'Loading...';
        } else {
            msgDiv.el.dom.style.display = 'none';
        }
        globalMaskEl.setStyle('zIndex', zIndex);
        globalMaskEl.setBox(viewSize);
        globalMaskEl.setVisible(visible);
        return globalMaskEl;
    };
    return showModalMask.call(Ext.WindowManager, visible, msg);
};


/**
 * 计算用时
 * @param startTime 开始时间
 * @param endTime   结束时间
 */
JSGetTakeTime = Ext.ux.util.getTakeTime = function (startTime, endTime) {
    if (startTime && endTime) {
        var millisecond = null, second = null, minute = null, hour = null, day = null;
        var startTimeV1 = new Date(startTime);
        var endTimeV1 = new Date(endTime);
        var timeDiff = endTimeV1 - startTimeV1;

        millisecond = (timeDiff % 1000).toFixed(0);
        second = Math.floor(timeDiff / 1000);

        if (second > 60) {
            minute = Math.floor(second / 60);
            second %= 60;
        }
        if (minute > 60) {
            hour = Math.floor(minute / 60);
            minute %= 60;
        }
        if (hour > 24) {
            day = Math.floor(hour / 24);
            hour %= 24;
        }

        var groupTime = '';
        if (day > 0) {
            groupTime = day + '天 ' + hour + '小时 ' + minute + '分 ' + second + '秒 ';
        } else if (hour > 0) {
            groupTime = hour + '小时 ' + minute + '分 ' + second + '秒 ';
        } else if (minute > 0) {
            groupTime = minute + '分 ' + second + '秒 ';
        } else if (second > 0) {
            groupTime = second + '秒 ';
        } else {
            groupTime = millisecond + '毫秒 ';
        }

        return groupTime;
    } else {
        return '无';
    }
}


/**
 * 获取当前东八区时间
 * @param time 时间戳
 */
JSGetGetTime = Ext.ux.util.getTime = function (time) {
    const date = time ? new Date(time) : new Date(),
        dateString = date.toISOString();

    return dateString.replace('Z', '+08:00');
}


/**
 * 获取产品配置属性
 * @param productId 产品id
 * @param attributeVersionId 属性版本id
 * @param isFilterSku 是否过滤sku
 */
JSGetProductConfigAttribute = Ext.ux.util.getProductConfigAttribute = function (productId, attributeVersionId, isFilterSku) {
    var filterParams = attributeVersionId ? [{
            "value": +attributeVersionId,
            "type": "number",
            "name": "versionedAttribute._id"
        }] : [],
        filterSku = [{
            "value": true,
            "type": "boolean",
            "name": "sku"
        }],
        url = adminPath + `api/products/configurable/${productId}/skuAttributes?page=1&limit=10000&attributeVersionId=${attributeVersionId}&filter=` + Ext.JSON.encode(filterParams),
        queryData = JSGetQuery(url, null),
        result = isFilterSku ? JSGetFilteredValues(filterSku, queryData) : queryData;

    return result;
}


/**
 * tree结构数据过滤
 * @param data           需处理数据
 * @param entryKey       tree循环节点 如items/children
 * @param filterParams   过滤参数 格式同搜索过滤数据格式
 */
JSRecursiveSearch = Ext.ux.util.recursiveSearch = function recursiveSearch(data, entryKey, filterParams) {
    const results = [];

    function matchesAllConditions(node) {
        return filterParams.every(filterParams => {
            const {name, type, operator, value} = filterParams,
                nodeValue = node[name];

            // 类型检查
            if (filterParams.type && typeof nodeValue !== type) {
                return false;
            }

            // 精确匹配
            if (operator === 'exactMatch') {
                return nodeValue === value;
            }

            // 模糊查询
            if (typeof value === 'string' && value.includes('%')) {
                const searchValue = value.replace(/%/g, '');
                return String(nodeValue).includes(searchValue);
            }

            // 默认精确匹配
            return nodeValue === value;
        });
    }

    function search(node) {
        if (matchesAllConditions(node)) {
            results.push(node);
        }

        if (node[entryKey] && Array.isArray(node[entryKey])) {
            node[entryKey].forEach(child => search(child));
        }
    }

    search(data);
    return results;
}

/**
 * 删除本地store中选中数据
 * @param store         所用store
 * @param selectedRecord     选中记录
 * @param key          删除字段
 * @param callBack     回调
 */
JSDeleteMemoryStoreSelectData = Ext.ux.util.deleteMemoryStoreSelectData = function deleteMemoryStoreSelectData(store, selectedRecord, key, callBack) {
    var storeData = Ext.clone(store.proxy.data),
        recordIds = selectedRecord.map(recordItem => {
            return recordItem.get(key);
        }),
        filterStoreData = storeData.filter(item => {
            return !recordIds.includes(item[key]);
        });

    JSSetLoading(true);
    setTimeout(() => {
        JSSetLoading(false);
        store.proxy.data = filterStoreData;
        store.load();
        callBack && callBack();
    }, 1000);
}

/**
 * 通过属性构建checkboxgroup
 * optionValueField 可以是 id 或者是code
 */
JSBuildCheckGroupByAttribute = function (attribute, attrOptions, optionValueField = 'id') {
    var options = attrOptions;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    context.font = '13px / 17px helvetica, arial, verdana, sans-serif';  // 设置字体
    function getTextWidth(text) {
        return Math.ceil(context.measureText(text).width) + 45;  // 返回文本的实际宽度
    }

    var arr = [];
    options?.map(item => {
        arr.push({
            boxLabel: item.displayValue,
            name: 'option',
            margin: '0 5 0 5',
            inputValue: item[optionValueField],
            width: getTextWidth(item.displayValue),
        });
    });
    return {
        xtype: 'checkboxgroup',
        fieldLabel: attribute.code,
        allowBlank: false,
        itemId: attribute.code,
        name: attribute.code,
        width: '100%',
        margin: '10 25',
        layout: {
            type: 'column',
        },
        items: arr,
    };
};

/**
 * 判断是.cn环境还是.com环境
 * 请求参数名称：platform
 * .cn对应值：pop_print
 * @constructor
 */
JSJudgeEnv = function () {
    var is_cn = false;
    window?.cnWebsites?.map(function (item) {
        if (adminPath.includes(item)) {
            is_cn = true;
        }
    });

    if (is_cn) {
        return 'pop_print';
    } else {
        return '';
    }

};

/**
 * 本地重写搜索
 * @param btn 按钮所在
 * @param storeData store数据源
 */
JSSearchActionHandlerMemory = Ext.ux.util.searchActionHandlerMemory = function (btn, storeData) {
    var form = btn.ownerCt.ownerCt,
        searchcontainer = form.ownerCt,
        store = searchcontainer.grid.store,
        filterData = form.getQuery(),
        cloneStoreData = Ext.clone(storeData);

    JSSetLoading(true);
    setTimeout(() => {
        JSSetLoading(false);
        if (filterData.length) {
            store.proxy.data = JSGetFilteredValues(filterData, cloneStoreData);
        } else {
            store.proxy.data = storeData;
        }
        store.load();
    }, 1000);
};

/**
 * 本地重写删除
 * @param store  store
 * @param selected 选中数据
 * @param key 删除的key
 */
JSDelectActionHandlerMemory = Ext.ux.util.delectActionHandlerMemory = function (store, selected, key) {
    var selectedLength = selected.length,
        msg = selectedLength === 1 ? '是否删除该数据?' : '是否删除所选数据?';

    if (selectedLength) {
        Ext.Msg.confirm('提示', i18n.getKey(msg), function (btn) {
            if (btn === 'yes') {
                JSDeleteMemoryStoreSelectData(store, selected, key, function () {
                    Ext.Msg.alert('提示', i18n.getKey('删除成功!'));
                })
            }
        })
    } else {
        Ext.Msg.alert('提示', i18n.getKey('请选择要删除的数据!'));
    }
};

/**
 * 获取所有数据
 * @param url 路径
 * @param filterParams 过滤参数
 * @param callBack 回调
 * @param otherConfig 其他配置
 * @returns {*}
 */
JSGetQueryAllData = Ext.ux.util.getQueryAllData = function (url, filterParams, callBack, otherConfig) {
    var extraUrl = `${url}?page=1&limit=100000&filter=` + Ext.JSON.encode(filterParams || []);

    return JSGetQuery(extraUrl, callBack, otherConfig);
};

/**
 * 删除数据
 * @param url 路径
 * @param store  store
 * @param selected 选中数据
 * @param key 删除的key
 * @param callBack 回调
 */
JSDelectActionHandler = Ext.ux.util.delectActionHandler = function (url, store, selected, key, callBack) {
    var selectedLength = selected.length,
        msg = selectedLength === 1 ? '是否删除该数据?' : '是否删除所选数据?';

    if (selectedLength) {
        Ext.Msg.confirm('提示', i18n.getKey(msg), function (btn) {
            if (btn === 'yes') {
                JSSetLoading(true);
                setTimeout(() => {
                    selected.forEach(item => {
                        var id = item.get(key),
                            fullUrl = `${url}/${id}`;

                        JSDeleteQuery(fullUrl);
                    })

                    JSSetLoading(false);
                    store.load();
                    callBack && callBack();
                }, 1000);
            }
        })
    } else {
        Ext.Msg.alert('提示', i18n.getKey('请选择要删除的数据!'));
    }
};


/**
 * 创建或编辑页面刷新  应用场景: 编辑页创建后转入编辑模式
 * @param originUrl 原始路径
 * @param data 数据
 * @param key 标识
 * @param configId 配置id
 * @param callBack 回调
 */
JSCreateOrEditPageRefresh = Ext.ux.util.delectActionHandler = function (originUrl, data, key, configId, callBack) {
    var isEdit = !!configId,
        url = isEdit ? `${originUrl}/${configId}` : originUrl;

    JSAsyncEditQuery(url, data, isEdit, function (require, success, response) {
        if (success) {
            var responseText = Ext.JSON.decode(response.responseText);
            if (responseText.success) {
                var returnData = responseText?.data?.content || responseText?.data,
                    returnId = returnData?.id || returnData?._id,
                    pageAddress = window.location.href,
                    connector = pageAddress.indexOf('?') > -1 ? '&' : '?', //连接符
                    editId = `${connector}${key}=${returnId}`,
                    title = JSGetCurrentIframeTitle(),
                    tabs = top?.Ext?.getCmp('tabs'),
                    pageId = tabs?.activeTab?.id;

                setTimeout(() => {
                    !isEdit && JSOpen({
                        id: pageId,
                        url: `${pageAddress}${editId}`,
                        title: title + '(' + returnId + ')',
                        refresh: true
                    })
                }, 2000)


                callBack && callBack(returnData);
            }
        }
    })
}


/**
 * 统一的属性选项组件
 * @returns {{xtype: string, displayField: string, valueField: string, disabled: boolean, hidden: boolean, editable: boolean, name: string, multiSelect: boolean, itemId: string, haveReset: boolean, selType: string, matchFieldWidth: boolean, store: {xtype: string, proxy: string, fields: [string,{name: string, convert: ((function(*, *): (*))|*)},string,string], data: *[]}, gridCfg: {height: number, width: number, selType: string, tbar: {itemId: string, items: [{xtype: string, text: string, handler: *},{xtype: string, text: string, handler: *},{xtype: string, text: string, handler: *}]}, columns: [{xtype: string, text: *, dataIndex: string, flex: number},{xtype: string, text: *, dataIndex: string, flex: number},{xtype: string, text: *, dataIndex: string, flex: number},{xtype: string, text: *, dataIndex: string, flex: number}]}, diySetValue: *, diyGetValue: (function(): [])}}
 * @constructor
 */
JSGetOptionGridCombo = function () {
    return {
        xtype: 'gridcombo',
        displayField: 'displayValue',
        valueField: 'id',
        disabled: true,
        hidden: true,
        editable: false,
        name: 'options',
        multiSelect: true,
        itemId: 'options',
        haveReset: true,
        selType: 'checkboxmodel',
        matchFieldWidth: false,
        store: {
            xtype: 'store',
            proxy: 'memory',
            fields: [
                {
                    name: 'id',
                    type: 'string'
                },
                {
                    name: 'displayValue',
                    convert: function (value, record) {
                        //如果没有displayValue,就用value
                        if (Ext.isEmpty(value)) {
                            return record.raw.value;
                        } else {
                            return value;
                        }
                    }
                },
                'name',
                'value'
            ],
            data: []
        },
        gridCfg: {
            height: 400,
            width: 600,
            selType: 'checkboxmodel',
            tbar: {
                itemId: 'tbar',
                items: [{
                    xtype: 'button',
                    text: '全选中',
                    handler: function (btn) {
                        var grid = btn.ownerCt.ownerCt;
                        grid.getView().getSelectionModel().selectAll();
                    }
                }, {
                    xtype: 'button',
                    text: '全取消',
                    handler: function (btn) {
                        var grid = btn.ownerCt.ownerCt;
                        grid.getView().getSelectionModel().deselectAll();
                    }
                }, {
                    xtype: 'button',
                    text: '反选',
                    handler: function (btn) {
                        var grid = btn.ownerCt.ownerCt;
                        var selectModel = grid.getView().getSelectionModel();
                        var selection = selectModel.getSelection();
                        var unSelection = [];
                        grid.store.data.each(function (record) {
                            if (selectModel.isSelected(record) == false) {
                                unSelection.push(record);
                            }
                        });
                        selectModel.select(unSelection);
                        selectModel.deselect(selection);
                    }
                }]
            },
            columns: [
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('id'),
                    dataIndex: 'id',
                    flex: 1,
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    flex: 1,
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('displayValue'),
                    dataIndex: 'displayValue',
                    flex: 1,
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('value'),
                    dataIndex: 'value',
                    flex: 1,
                },
            ],
        },
        diySetValue: function (data) {
            var me = this;
            if (Ext.isArray(data)) {
                data = data.toString();
            }
            me.setSubmitValue(data);
        },
        diyGetValue: function () {
            var me = this;
            var arr = me.getSubmitValue();
            if (me.multiSelect == true) {
                return arr;
            } else {
                return arr.toString();
            }

        },
        setSelectType: function (multiSelect = 'MULTI') {//SINGLE  or MULTI
            var optionsCombo = this;
            optionsCombo.multiSelect = multiSelect == 'MULTI' ? true : false;
            if (optionsCombo.rendererd == true) {
                if (multiSelect == true) {
                    optionsCombo.getPicker().grid.down('[itemId=tbar]').setVisible(true);
                    optionsCombo.getPicker().getSelectionModel().allowDeselect = true;
                    optionsCombo.getPicker().getSelectionModel().setSelectionMode('SIMPLE');
                } else {
                    optionsCombo.getPicker().grid.down('[itemId=tbar]').setVisible(false);
                    optionsCombo.getPicker().getSelectionModel().allowDeselect = false;
                    optionsCombo.getPicker().getSelectionModel().setSelectionMode('SINGLE');
                }
                if (optionsCombo.getPicker()) {//已经渲染
                    optionsCombo.getPicker().refresh();
                }
            }
        }
    }
};


/**
 * 根据导出信息内容大小判断是直接导出，还是邮件异步导出
 * @type {Ext.ux.util.delectActionHandler}
 */
JSExportExcelV2 = Ext.ux.util.delectActionHandler = function (url, emailUrl, filterArray, store, fieldName = '导出文件.xls') {
    var controller = this;
    var property = store.sorters?.items[0].property,
        direction = store.sorters?.items[0].direction,
        sort = {"property": property, "direction": direction},
        sorters = [sort],
        filterString = {
            filter: JSON.stringify(filterArray),
            sort: JSON.stringify(sorters)
        };
    JSShowNotification({
        type: 'info',
        title: '导出发起成功 请耐心等待!',
    });


    /**
     *  部分导出需要根据数据量进行判断导出数据的方式
     * @param data
     * @param code
     */
    var queryExportExcelEmail = function (url, jsonData) {
        var controller = this;
        JSAjaxRequest(url, "POST", true, jsonData, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var data = responseText.data;
                    JSShowNotification({
                        type: data ? 'success' : 'error',
                        title: data ? '邮件发起成功,请耐心等待!' : '邮件发起失败,请询问开发人员!',
                    });
                }
            }
        }, true);
    };

    var sendXHR = function () {
        var x = new XMLHttpRequest();
        x.open("POST", url, true);
        x.setRequestHeader('Content-Type', 'application/json');
        x.setRequestHeader('Access-Control-Allow-Origin', '*');
        x.setRequestHeader('Authorization', 'Bearer ' + Ext.util.Cookies.get('token'));
        x.responseType = 'blob'; // 设置响应类型为 blob
        x.onload = function (e) {
            const contentType = x.getResponseHeader("Content-Type");
            // 检查响应的内容类型
            if (x.status === 200) {
                if (contentType === 'application/json') {//1000条以上
                    // 处理 JSON 响应
                    const reader = new FileReader();
                    reader.onload = function (event) {
                        var jsonResponse = JSON.parse(event.target.result),
                            {isSuccess, count, remark} = jsonResponse.data;
                        if (!isSuccess) {
                            if (count >= 5000) { //超过5000禁止导出
                                Ext.Msg.alert('提示', '导出数据记录超过5000条,请联系后台工作人员帮助导出! (邮箱: dickwong@qpp.com)');
                            } else if (count >= 1000) {
                                createExportPromptWindow();
                            } else {
                                Ext.Msg.alert('导出请求报错', remark);
                            }
                        } else {
                            Ext.Msg.alert('提示', '未获取到文件流!');
                        }
                    };
                    reader.readAsText(x.response); // 读取响应为文本
                } else {
                    //1000条一下，直接导出
                    // 处理文件流响应
                    const blob = new Blob([x.response], {type: contentType});
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = fieldName || '导出文件.xls'; // 修改文件名为合适的格式
                    a.click();
                    JSShowNotification({
                        type: 'success',
                        title: '导出成功!',
                    });
                }
            }
        };
        x.send(JSON.stringify(filterString));
    };

    /**
     * 选择导出方式的弹窗
     * @param data
     * @param callBack
     */
    var createExportPromptWindow = function () {
        var userInfo = Ext.JSON.decode(Ext.util.Cookies.get('user'));
        var email = userInfo.email;
        var win = Ext.create('Ext.window.Window', {
            title: i18n.getKey('导出提示'),
            modal: true,
            constrain: true,
            layout: 'fit',
            width: 500,
            items: [{
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    margin: '10 25 5 25',
                    allowBlank: true,
                    width: '80%'
                },
                layout: 'vbox',
                items: [
                    {
                        xtype: 'displayfield',
                        name: 'prompt',
                        itemId: 'prompt',
                        width: '100%',
                        fieldStyle: {
                            color: 'red',
                            weight: 'bold'
                        },
                        value: '导出数据记录超过1000条，系统将采用异步导出文件到您的邮箱!'
                    },
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('邮箱'),
                        name: 'email',
                        itemId: 'email',
                        vtype: 'email',
                        allowBlank: false,
                        value: email
                    },
                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('邮件备注'),
                        height: 80,
                        name: 'remark',
                        itemId: 'remark',
                    }
                ],
            }],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    text: i18n.getKey('导出'),
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form');
                        if (form.isValid()) {
                            var formData = form.diyGetValue();
                            var jsonData = {
                                isSendEmail: true,
                                email: formData.email,
                                remark: formData.remark,
                                dataExportDTO: filterString
                            };
                            queryExportExcelEmail(emailUrl, jsonData);
                        }
                        win.close();
                    }
                }
            }
        });
        win.show();
    };


    sendXHR();
}

JSShowConfigHelp = function (htmlStr) {
    //        var str = '规则1 下单后,账单会同步生成<br>';
    var win = Ext.create('Ext.window.Window', {
        title: '配置相关说明',
        width: 650,
        height: 250,
        modal: true,
        layout: {
            type: 'vbox',
            align: 'center',
            pack: 'center'
        },
        items: [
            {
                xtype: 'component',
                width: 600,
                html: `<div style="text-align: center;"><font style="font-weight: bold;font-size: 16px">${htmlStr}</font><div>`
            }
        ]
    });
    win.show();
}


//1.添加错误监听
JSAjaxRequestDeal();
//2.处理401报错
JSDeal401Exception();
//3.重写Ext的特定方法
JSOverWriteExt();
JSLogEventName();



