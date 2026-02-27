/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.define('CGP.materialdescriptioninfo.controller.Controller', {
    // 物料模式的渲染信息
    isMaterialRefreshData: function (record, infoTab) {
        var controller = this;
        var materialId = record.getId().split('-');
        // 选中的子id
        var recordId = materialId[materialId.length - 1];
        // 选中的父Id
        var parentId = materialId[0];
        // 选中的路径
        var path = record.getPath();
        // 转换路径格式
        var newPath = controller.transitionPath(path);
        var url = adminPath + 'api/materialDesc/' + parentId;
        infoTab && JSSetLoading(true);
        JSAjaxRequest(url, 'GET', true, null, false, function (require, success, response) {
            JSSetLoading(false);
            if (success) {
                var responseMessage = Ext.JSON.decode(response.responseText),
                    data = responseMessage.data,
                    itemData = {};

                // 对比路径拿到对应的数据
                if (responseMessage.success) {
                    data && data.forEach(item => {
                        var materialPath = item.materialPath;
                        newPath === materialPath && (itemData = item);
                    })
                    // 渲染该id对应的数据
                    infoTab.refreshData(itemData, parentId, newPath, true, recordId);
                }

            }
        })
    },
    // 渲染值模板win中的数据
    refreshWinData: function (record, infoTab) {
        var controller = this,
            materialId = record.getId(),
            arr = materialId.split('-'),
            // 选中的id
            recordId = arr[arr.length - 1];
        // 选中的路径
        var path = record.getPath(),
            selectedPath = controller.transitionPath(path);

        infoTab.selectedPath = selectedPath;
        infoTab.refreshData(selectedPath, recordId);
    },
    // 转换路径文本  例如p传入的path为12/13-13.5/14
    transitionPath: function (path) {
        var pathArray = [],
            array = path.split('/'),
            pathString = array[array.length - 1],
            resultSet = pathString.split('-');

        resultSet.forEach((item, index) => {
            ((index + 1) % 2 !== 0) && pathArray.push(item);
        });

        return pathArray.join(',');
    },
    //请求产品描述信息
    queryProductDescriptionInfo: function (bomId) {
        var data = [],
            url = adminPath + `api/ProductMaterialDescription?page=1&limit=12&filter=[{"name":"bom.id","value":${bomId},"type":"number"}]`;
        JSSetLoading(true);
        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            JSSetLoading(false);
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText.data.content[0];
                }
            }
        })
        return data;
    },
    // 产品模式的渲染信息
    isProductRefreshData: function (record, infoTab, refreshData) {
        var controller = this;
        var materialId = record.getId().split('-');
        // 选中的父Id
        var parentId = materialId[0];
        // 选中的路径
        var path = record.getPath();
        // 转换路径格式
        var newPath = controller.transitionPath(path);
        var itemData = {};
        // 选中的子id
        var recordId = materialId[materialId.length - 1];
        // 对比路径拿到对应的数据
        refreshData && refreshData.forEach((item) => {
            var materialPath = item.materialPath;
            newPath === materialPath && (itemData = item);
        })
        infoTab.refreshData(itemData, parentId, newPath, false, recordId);

    },
    // 请求单条物料信息
    queryMaterialData: function (materialId) {
        var data = [];
        var url = adminPath + 'api/materials/' + materialId;
        JSSetLoading(true);
        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            JSSetLoading(false);
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText.data;
                }
            }
        })
        return data;
    },
    // 获取物料类型
    getMaterialType: function (clazz) {
        if (!Ext.isEmpty(clazz)) {
            if (clazz === 'com.qpp.cgp.domain.bom.MaterialType') {
                return 'MaterialType'
            } else if (clazz === 'com.qpp.cgp.domain.bom.MaterialSpu') {
                return 'MaterialSpu'
            }
        }
    },
    //通过选中路径获取到其子id
    getPathToId: function (path) {
        var selectedArray = path.split(',');
        return selectedArray[selectedArray.length - 1];
    },
    //获取产品Sku属性信息
    getProductSkuAttribute: function (productId) {
        var data = [],
            url = adminPath + `api/products/configurable/${productId}/skuAttributes?page=1&start=0&limit=1000`;
        JSSetLoading(true);
        JSAjaxRequestForAttributeVersion(url, 'GET', false, null, null, function (require, success, response) {
            JSSetLoading(false);
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText.data;
                }
            }
        })

        // 过滤Design属性
        // return data.filter(item => item.sku);
        return data;
    },
    // 首字母大写
    capitalizeFirstLetter: function (str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },
    //值模板规则
    valueTemplateRule: function (text) {
        /* 先定义值特征
         三个特征
         1.值中存在两种类型的值 一是被''/""包裹的字符串 二是不被''/""包裹的字符串
         2.不被''/""包裹的字符串要合法 需要args.context作为开头 既是变量
         3.变量与字符串之间由+所连接
         */

        // 第一步 将正确的字符串与变量摘出 放入数组中
        // '([^']*)'|"([^"]*)"匹配字符串中的所有''/""内的内容
        // args\.context\.[\w\[\]'"._]+ 匹配字符串中的所有args.context开头的字符()
        var pattern = /'([^']*)'|"([^"]*)"|args\.context\.[\w\[\],'"._]+/g,
            matches = text.match(pattern),
            newText = '',
            contextArray = [];

        // 第二步 判断被摘出的字符串与变量是否合法 并拼接为全合法字字符newText
        if (matches) {
            let validMatches = [];
            for (let i = 0; i < matches.length; i++) {
                const match = matches[i];
                if (match.startsWith("'") || match.startsWith('"')) {
                    // 如果字符串已经被引号包裹，则直接添加到合法字符串数组中
                    validMatches.push(match);
                } else {
                    // 如果字符串未被引号包裹，则根据是否以 args.context 开头进行判断
                    const trimmedMatch = match.trim();
                    if (trimmedMatch.startsWith('args.context.')) {
                        // 用正则表达式匹配 args.context.xxx 格式的字符串
                        contextArray.push(trimmedMatch);
                        const contextPattern = /^args\.context\.[\w\[\],'"._]+$/;
                        if (contextPattern.test(trimmedMatch)) {
                            validMatches.push(trimmedMatch);
                        } else {
                            // 如果字符串不符合规则，则整个字符串不合法
                            validMatches = null;
                            break;
                        }
                    } else {
                        // 如果字符串既不是已经被引号包裹的字符串，也不是以 args.context 开头的字符串，则整个字符串不合法
                        validMatches = null;
                        break;
                    }
                }
            }

            // 获取到可检测到正确的字符 并用+拼接
            if (validMatches !== null) {
                newText = validMatches.join(' + ');
            }
        }

        // 将两字符串合并 重合的green 不重合的为red
        function mergeStrings(str1, str2, isFont) {
            const m = str1.length;
            const n = str2.length;
            const dp = Array.from({length: m + 1}, () => Array.from({length: n + 1}, () => 0));

            // 填充 dp 数组
            for (let i = 1; i <= m; i++) {
                for (let j = 1; j <= n; j++) {
                    if (str1[i - 1] === str2[j - 1]) {
                        dp[i][j] = dp[i - 1][j - 1] + 1;
                    } else {
                        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                    }
                }
            }

            let result = '';
            let i = m;
            let j = n;

            while (i > 0 || j > 0) {
                if (i === 0) {
                    result = getIsFont(isFont, str2[j - 1], 'red') + result;
                    j--;
                } else if (j === 0) {
                    result = getIsFont(isFont, str1[i - 1], 'red') + result;
                    i--;
                } else if (str1[i - 1] === str2[j - 1]) {
                    result = getIsFont(isFont, str1[i - 1], 'green') + result;
                    i--;
                    j--;
                } else if (dp[i - 1][j] > dp[i][j - 1]) {
                    result = getIsFont(isFont, str1[i - 1], 'red') + result;
                    i--;
                } else {
                    result = getIsFont(isFont, str2[j - 1], 'red') + result;
                    j--;
                }
            }

            return result;
        }

        function getIsFont(isFont, text, color) {
            return isFont ? `<span style="color:${color}">${text}</span>` : text;
        }

        // 第三步 将全合法字符与初始字符融合 在初始字符中与合法字符重合的变绿 不重合的变红
        return {
            contextArray: contextArray,
            stringFont: mergeStrings(text, newText, true),
            string: mergeStrings(text, newText, false)
        }
    },
    // 替换文本
    replaceText: function (originalText, searchText, replaceText) {
        var controller = this,
            regex = new RegExp(controller.removeBrackets(searchText), 'g'), // 创建一个正则表达式对象，用于匹配所有的 searchText
            modifiedText = controller.removeBrackets(originalText).replace(regex, replaceText); // 将所有匹配的 searchText 替换为 replaceText
        return modifiedText;
    },
    // 去除[与]
    removeBrackets: function (str) {
        return str.replace(/\[|\]/g, '');
    },
    // 去除字符串双引号
    removeStringStyle: function (str) {
        return str.replace(/\'|\"/g, '');
    },
    //值模板无条件值预览
    valueTemplateValuePreview: function (text, data) {
        // 拿到变量
        var controller = this,
            pattern = /args\.context\.[\w\[\],'"._]+/g,
            matches = text.match(pattern),
            // 拿到变量内id路径
            regex = /args\.context\.materialDesc\['(\d+(?:,\d+)*)'\]\.([a-zA-Z0-9_]+)/,
            result = text,
            resultRule = /'([^']*)'|"([^"]*)"/g,
            newResult = '';
        ;
        matches.forEach(item => {
            var iteMatches = item.match(regex),
                // 去除引号并对应路径id 拿到数据
                itemData = data[iteMatches[1]],
                itemName = itemData[iteMatches[2]];
            result = controller.replaceText(result, item, `'${itemName}'`);
        })
        var resultMatches = result.match(resultRule);
        resultMatches.forEach(item => {
            newResult += controller.removeStringStyle(item)
        })
        console.log(result)
        console.log(newResult)
        return newResult;
    },

    parseMaterialDesc: function (arr = []) {
        const result = [];

        const regex = /materialDesc\['([^']+)'\]\.([^.\]]+)/;

        for (const str of arr) {
            const match = regex.exec(str);
            if (match) {
                result.push({
                    path: match[1],
                    key: match[2],
                    originValue: str,
                });
            }
        }

        return result;
    },

    // 校验参数有效性的信息
    getVerificationParams: function (textareaValue, productConfigBomId, materialId, productId) {
        var controller = this,
            url = adminPath + 'api/materialDesc/' + materialId + `/context?productConfigBomId=${productConfigBomId}`,
            // 可用参数上下文
            materialContext = JSGetQuery(url),
            // 可用产品属性参数
            productAttributes = controller.getProductSkuAttribute(productId),
            // 可用产品属性参数Codes
            productAttributeCodes = productAttributes.map(item => item['code']),
            // 有效参数路径
            validParamsPaths = Object.keys(materialContext),
            // 获取到所写模板用到的所有上下文参数
            {contextArray} = controller.valueTemplateRule(textareaValue),
            // 待验证参数
            toBeVerifiedParams = controller.parseMaterialDesc(contextArray),
            // 获取到所写模板用到的属性参数
            attributeContextArray = controller.extractAttrKeys(textareaValue),
            // 路径不匹配的参数
            mismatchingPathParams = [],
            // 路径合法的参数
            pathParams = [],
            // code不匹配的参数
            mismatchingKeyParams = [],
            // code 合法的参数
            keyParams = [],
            // 属性Code 不匹配的参数
            mismatchingAttributeCodeParams = [],
            // 属性Code 合法的参数
            attributeCodeParams = [];

        //验证可用参数
        toBeVerifiedParams.forEach(item => {
            var {path, key} = item;

            // 先判断是否合法路径
            if (validParamsPaths.includes(path)) {
                // 当前路径下的所有参数集合
                var keyObject = materialContext[path],
                    pathAllParams = Object.keys(keyObject);

                pathParams.push(item);

                // 路径合法 继续判断是否合法Code
                if (pathAllParams.includes(key)) {
                    keyParams.push(item);
                } else {
                    mismatchingKeyParams.push(item);
                }
            } else {
                mismatchingPathParams.push(item);
            }
        });

        //验证可用属性
        attributeContextArray.forEach(item => {
            var {attributeCode} = item;

            if (productAttributeCodes.includes(attributeCode)) {
                attributeCodeParams.push(item);
            } else {
                mismatchingAttributeCodeParams.push(item);
            }
        })

        return {
            keyParams: keyParams,
            pathParams: pathParams,
            attributeCodeParams: attributeCodeParams,
            mismatchingKeyParams: mismatchingKeyParams,
            mismatchingPathParams: mismatchingPathParams,
            mismatchingAttributeCodeParams: mismatchingAttributeCodeParams,
        }
    },

    /**
     * 从字符串中提取出所有 attrs['...'] 中的字段名
     * @param {string} str
     * @returns {string[]} 提取到的字段数组
     */
    extractAttrKeys: function (str = '') {
        var regex = /attrs\['([^']+)'\]/g,
            result = [],
            match;

        while ((match = regex.exec(str)) !== null) {
            result.push({
                originValue: match[0],
                attributeCode: match[1],
            });
        }

        return result;
    },

    // 获取组合报错文本
    getVerificationParamsErrorText: function (verificationParams) {
        var controller = this,
            {mismatchingKeyParams, mismatchingPathParams} = verificationParams,
            errorCodeTexts = mismatchingKeyParams.map(item => {
                var {originValue, key} = item;

                return `${originValue}中的 ${key} 未能找到!`
            }),
            errorPathTexts = mismatchingPathParams.map(item => {
                var {originValue, path} = item;

                return `${originValue}中的 ${path} 未能找到!`
            });

        return {
            errorCodeTexts: errorCodeTexts,
            errorPathTexts: errorPathTexts,
        }
    },

    // 创建校验错误参数信息窗口
    createVerificationParamsErrorGridWindow: function (store, loadUrl, callBack) {
        var controller = this,
            proxy = store.proxy,
            {type, data, url} = proxy,
            isShowDeleteAction = false,
            isMemory = ['pagingmemory', 'memory'].includes(type);

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            // modal: true,
            constrain: true,
            title: i18n.getKey('错误信息'),
            width: 1000,
            height: 600,
            items: [
                {
                    xtype: 'searchcontainer',
                    name: 'searchcontainer',
                    itemId: 'searchcontainer',
                    filterCfg: {
                        minHeight: 60,
                        header: false,
                        hidden: true,
                        layout: {
                            type: 'table',
                            columns: 3
                        },
                        defaults: {
                            isLike: true
                        },
                        searchActionHandler: function (btn) { //重写本地查询
                            var form = btn.ownerCt.ownerCt,
                                searchcontainer = form.ownerCt,
                                store = searchcontainer.grid.store;

                            if (isMemory) {
                                JSSearchActionHandlerMemory(btn, data);
                            } else {
                                if (form.isValid()) {
                                    store.loadPage(1);
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                hideTrigger: true,
                                name: 'id',
                                itemId: 'id',
                                fieldLabel: i18n.getKey('id'),
                            },
                            {
                                xtype: 'textfield',
                                name: 'title',
                                itemId: 'title',
                                fieldLabel: i18n.getKey('title'),
                            },
                            {
                                xtype: 'textfield',
                                name: 'code',
                                itemId: 'code',
                                fieldLabel: i18n.getKey('displayName'),
                            },
                        ]
                    },
                    gridCfg: {
                        pagingBar: false,
                        editAction: false,
                        selModel: {
                            selType: 'rowmodel'
                        },
                        store: store,
                        deleteAction: isShowDeleteAction,
                        columnDefaults: {
                            tdCls: 'vertical-middle',
                            align: 'center',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip ="' + value + '"';
                                return value
                            }
                        },
                        editActionHandler: function (grid, rowIndex, colIndex, el, event, record, dom) {

                        },
                        deleteActionHandler: function (view, colIndex, rowIndex, el, event, record, dom) {
                            var grid = view.ownerCt,
                                store = grid.store;

                            if (isMemory) {
                                JSDelectActionHandlerMemory(store, [record], 'id');
                            } else {
                                JSDelectActionHandler(url, store, [record], 'id', function () {
                                    console.log('删除成功!');
                                });
                            }
                        },
                        features: [
                            {
                                ftype: 'grouping',
                                groupByText: '用本字段分组',
                                showGroupsText: '显示分组',
                                startCollapsed: false,
                                groupHeaderTpl: [
                                    '{name:this.belongsToParent}',
                                    ' ',
                                    {
                                        belongsToParent: function (name) {
                                            var typeGather = {
                                                    key: `${JSCreateFont('red', true, '键名')} 存在问题`,
                                                    path: `${JSCreateFont('red', true, '路径')} 存在问题`,
                                                    attributeCode: `${JSCreateFont('red', true, '属性代码')} 存在问题`,
                                                },
                                                text = typeGather[name];

                                            return text
                                        }
                                    }
                                ],
                            }
                        ],
                        columns: [
                            {
                                text: i18n.getKey('原值'),
                                dataIndex: 'originValue',
                                width: 600,
                                tdCls: 'vertical-middle',
                                sortable: true
                            },
                            {
                                text: i18n.getKey('存在问题'),
                                dataIndex: 'type',
                                flex: 1,
                                renderer: function (value, metadata, record) {
                                    var typeGather = {
                                            key: record.get('key'),
                                            path: record.get('path'),
                                            attributeCode: record.get('attributeCode'),
                                        },
                                        errorValue = typeGather[value];

                                    return errorValue;
                                }
                            },
                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: store,
                            memoryLoad: function () {
                                // 如果有loadUrl便请求数据 没有就用本地数据
                                var queryData = loadUrl ? JSGetQueryAllData(loadUrl) : data;

                                JSSetLoading(true);
                                setTimeout(() => {
                                    JSSetLoading(false);

                                    if (!isShowDeleteAction) {  //存在本地删除功能时不开启本地刷新
                                        store.proxy.data = queryData;
                                        store.load();
                                    }
                                }, 1000);
                            },
                            doLoad: function () {
                                var me = this,
                                    current = me.store.currentPage;

                                if (me.fireEvent('beforechange', me, current) !== false) {
                                    me.store.loadPage(current);
                                }
                            },
                            doRefresh: function () { //本地刷新
                                var me = this;

                                isMemory ? me.memoryLoad() : me.doLoad();

                            },
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        }
                    }
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                cancelBtnCfg: {
                    hidden: true
                },
                saveBtnCfg: {
                    text: i18n.getKey('关闭'),
                    iconCls: 'icon_close',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            searchcontainer = win.getComponent('searchcontainer'),
                            selected = searchcontainer.grid.getSelectionModel().getSelection();

                        callBack && callBack(win, selected);
                    }
                },
            },
        }).show();
    },

})