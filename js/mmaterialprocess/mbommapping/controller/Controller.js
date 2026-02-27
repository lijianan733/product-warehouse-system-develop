/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.controller.Controller', {
    /**
     * 保存tab中的内容
     * @param tab
     */
    saveValue: function (tab) {
        var me = this;

        var myMask = new Ext.LoadMask(tab, {msg: "Please wait..."});
        if (me.validTab(tab)) {
            myMask.show();
            var data = me.getTabValue(tab);
            console.log(data);
            var url = mBomApiPath + 'api/eds/materialMapping';
            var method = 'POST'
            if (tab.createOrEdit == 'edit') {
                url = mBomApiPath + 'api/eds/materialMapping/' + tab.recordId;
                method = 'PUT';
            }
            data.clazz = "com.qpp.qris.eds.domain.mapping.MaterialMapping";
            Ext.Ajax.request({
                url: url,
                method: method,
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                jsonData: data,
                success: function (response) {
                    myMask.hide();
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (responseMessage.success) {
                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'));
                        tab.createOrEdit = 'edit';
                        tab.recordId = responseMessage.data._id;
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);

                    }
                },
                failure: function (response) {
                    myMask.hide();
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            });
        }
    },
    /**
     *
     * @param data
     */
    setValue: function (tab, data) {
        var me = tab;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            item.setValue(data);
        }

    },
    /**
     * 获取所有tab中的值
     * @param tab
     */
    getTabValue: function (tab) {
        var me = this;
        var result = {};
        for (var i = 0; i < tab.items.items.length; i++) {
            var item = tab.items.items[i];
            result = Ext.Object.merge(result, item.getValues());
        }
        return result;
    },
    /**
     * 在保存前校验所有tab下的panel
     * @param tab
     */
    validTab: function (tab) {
        var me = this;
        var isValid = true;
        for (var i = 0; i < tab.items.items.length; i++) {
            var item = tab.items.items[i];

            if (!item.isValid()) {//校验不通过
                isValid = false;
                tab.setActiveTab(item);
                return isValid;
            } else if (item.itemId == 'baseInfoForm') {//baseInfoForm校验通过了，不管其他两个页面是否已经渲染，设置其他两个页面的mmtId
                var contextVariablesGrid = tab.getComponent('contextVariablesGrid');
                var mappingGrid = tab.getComponent('mappingGrid');
                var mmtId = item.getComponent('mmtId').getValue();
                mappingGrid.mmtId = mmtId;
                contextVariablesGrid.mmtId = mmtId;
            }
        }
        return isValid;
    },
    /**
     * 新建ScopeMappingOperator类型的时候
     * 根据mbiId获取到对应的结构，通过接口获取到该结构下的所有决策树分支
     */
    buildMMPredicatesData: function (mmtId, bomItemPath) {
        var rawData = null;
        var mmtId = mmtId;
        var bomItemPath = bomItemPath;
        Ext.Ajax.request({
            url: encodeURI(mBomApiPath + 'api/eds/materials/' + mmtId + '/bomItem/multipleMaterialScopes?bomItemPath=' + bomItemPath),
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    console.log(responseMessage);
                    rawData = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        var result = [];
        for (var i = 0; i < rawData.length; i++) {
            var item = rawData[i];
            result.push({
                scopeId: item._id,
                predicates: [],
            });
            var optionMaterial = [];
            optionMaterial.push(item.scope);
            optionMaterial = optionMaterial.concat(item.materialScopes);
            for (var j = 0; j < optionMaterial.length; j++) {
                var innerItem = optionMaterial[j];
                result[i].predicates.push({
                    condition: {},
                    clazz: 'com.qpp.qris.eds.domain.mapping.DiscreteExcludePredicate',
                    mm: innerItem.material
                })
            }
        }
        return result;
    },
    /**
     * 判断断言部分是否填写完整
     */
    predicateIsComplete: function (data) {
        var result = true;
        var noCompleteScope = [];
        for (var i = 0; i < data.length; i++) {
            var itemIsComplete = true;
            var item = data[i];
            for (var j = 0; j < item.predicates.length; j++) {
                result = Ext.Object.isEmpty(item.predicates[j].condition);
                if (result == false) {//不为空
                } else {//为空
                    itemIsComplete = false;
                }
            }
            if (itemIsComplete == false) {
                noCompleteScope.push(
                    item.scopeId
                )
            }
        }
        if (noCompleteScope.length > 0) {
            return noCompleteScope;
        } else {
            return true;
        }
    },
    /**
     * 获取配置attribute value可用上下文
     * @param mmtId
     * @param smtId
     */
    getAttributeValueOperatorContext: function (mmtId, smtId) {
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + mmtId + '/smts/' + smtId + '/configAttributeValueContext',
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    window.attrMappingOperatorContext = responseMessage.data;

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
    },
    /**
     * 获取配置BomItem operator可用上下文
     * @param mmtId
     * @param smtId
     */
    getBomItemOperatorContext: function (mmtId, smtId) {
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + mmtId + '/smts/' + smtId + '/configBomItemOperatorContext',
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    window.mbiMappingOperatorContext = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
    },
    /**
     *获取到指定的bomITtem下的scope结构,根据scope判断有啥类型的分支节点
     * @param mmtId
     * @param smtId
     */
    getBomItemMaterialScopeType: function (mmtId, path) {
        var scopeTree = null;
        var typeArray = [];//该bomItem包含的scope类型列表
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + mmtId + '/bomItem/materialScopeTree?path=' + path,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    scopeTree = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        for (var i = 0; i < scopeTree.length; i++) {
            var item = scopeTree[i];
            if (item.clazz == 'com.qpp.qris.eds.domain.bomitem.SingleBOMItem') {
                typeArray.push('com.qpp.qris.eds.domain.bomitem.SingleBOMItem');
            }
            if (item.clazz == 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope') {
                typeArray.push('com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope');
            }
            if (item.clazz == 'com.qpp.qris.eds.domain.decisionNode.MMCondition' || item.clazz == 'com.qpp.qris.eds.domain.decisionNode.MMNode') {
                typeArray.push('com.qpp.qris.eds.domain.bomitem.DecisionMaterialScope');
            }
        }
        return typeArray;
    },
    /**
     * 根据物料，和物料下某个mbomItemId，
     * 或值mbi决策树下某个mbomItemId，查找指定路径
     * @param mmtId
     * @param mbiId
     */
    getBomItemPath: function (mmtId, mbiId) {
        var me = this;
        var path = null;
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + mmtId + '/bomItemDecision/path?bomItemDecisionId=' + mbiId,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    path = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return path;
    },
    /**
     * 获取需要导入的外部变量
     */
    getOuterContext: function (mmtId) {
        var me = this;
        var rawData = [];
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + mmtId + '/decisionVariableDesc',
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    for (var i = 0; i < responseMessage.data.length; i++) {
                        var item = responseMessage.data[i];
                        rawData.push(
                            {
                                key: item.variableName,
                                clazz: 'com.qpp.qris.eds.context.variables.KeyValuePair',
                                value: null
                            }
                        )
                    }
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return rawData;
    },
    /**
     * 查找本地配置的上下文变量是否少于远程的上下文变量
     * @param contextGrid 上下文变量的grid
     * @param outerContext 接口获取到需要配置的上下变量
     */
    localDataCompareWidthOuterContext: function (contextGrid, outerContext) {
        var unAddOuterContextArray = [];
        for (var i = 0; i < outerContext.keys.length; i++) {
            var key = outerContext.keys[i];
            var isHasAdded = false;
            for (var j = 0; j < contextGrid.store.proxy.data.length; j++) {
                if (key == contextGrid.store.proxy.data[j].key) {
                    isHasAdded = true;//已经存在
                    break;
                }
            }
            if (isHasAdded == false) {
                unAddOuterContextArray.push({
                    key: key,
                    clazz: 'com.qpp.qris.eds.context.variables.KeyValuePair',
                    value: null
                })
            }
        }
        return unAddOuterContextArray;
    },
    /**
     * 获取指定物料的bomItem列表
     */
    getMBomItems: function (MMTId) {
        var result = [];
        var url = mBomApiPath + 'api/eds/materials/' + MMTId + '/competedTree/children?page=1&start=0&limit=1000'
        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                result = responseText.data;
            }
        })
        return result;
    }
})
