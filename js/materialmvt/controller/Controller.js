/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.define("CGP.materialmvt.controller.Controller", {
    mvtId: null,
    mmvtId: null,
    materialId: null,
    materialClazz: null,
    constructor: function (config) {
        var me = this;
        Ext.Object.merge(me, config);
        me.callParent(arguments);
    },
    /*    /!**
         * 根据物料id来查找改物料的
         *!/
        builderContextData: function (mmvtId) {
            var url = adminPath + `api/materialMvts/${mmvtId}/context`;
            var materialInfo = {};
            JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        materialInfo = responseText.data;
                    }
                }
            });
            var rtType = materialInfo.spuRtType;
            var contentData = [];
            return contentData;


        },*/
    saveMMVt: function (data, tab) {
        var url = adminPath + 'api/materialMvts';
        var method = 'POST';
        if (data._id) {
            url += '/' + data._id;
            method = 'PUT';
        }
        JSAjaxRequest(url, method, true, data, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    tab.setValue(responseText.data);
                }
            }
        }, true)
    },

    /**
     * 管理productMaterialViewTypeTemplateConfig
     */
    managerProductMaterialViewTypeTemplateConfig: function (mmvtId) {

    },
    buildRelateConfigTab: function (mmvtId) {
        var controller = this;
        var tab = top.Ext.getCmp('tabs').getComponent('relateConfig_' + mmvtId);
        var materialId = controller.materialId;
        var materialClazz = controller.materialClazz;
        if (tab) {
        } else {
            tab = JSOpen({
                id: 'relateConfig_' + mmvtId,
                url: path + `partials/materialmvt/relateconfig.html` +
                    `?mmvtId=${mmvtId}&materialId=${materialId}&materialClazz=${materialClazz}`,
                title: `MMVT(${mmvtId})相关配置`,
                refresh: true
            });
        }
        top.Ext.getCmp('tabs').setActiveTab(tab);
    },
    /**
     * JSOpen的相同配置
     * @param cfg
     */
    addNewTab: function (cfg) {
        var controller = this;
        var tagWin = null;
        window.addEventListener("message", function (event) {
            //接受信息
            console.log(event.source.iframeTag);
            if (event.data == `relateConfig_${controller.mmvtId}`) {
                tagWin = event.source;
                clearInterval(task);
                if (tagWin) {
                    var innerTab = tagWin.Ext.getCmp('relateConfigTab');
                    var url = cfg.url
                    var title = cfg.title;
                    var tab = innerTab.getComponent(cfg.id);
                    if (tab == null) {
                        tab = innerTab.add({
                            id: cfg.id,
                            title: title,
                            html: '<iframe id="tabs_iframe_' + 'edit' + '" src="' + url + '" width="100%" height="100%" frameBorder="0" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>',
                            closable: true
                        });
                    } else {
                        tab.setTitle(title);
                        tab.update('<iframe id="tabs_iframe_' + 'edit' + '" src="' + url + '" width="100%" height="100%" frameBorder="0" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>');
                    }
                    innerTab.setActiveTab(tab);
                }
            }
        });
        controller.buildRelateConfigTab(controller.mmvtId);
        //轮询子frame
        window.iframeTag = 'xxxxxxxxxxxxxxxxxxxx';
        var task = setInterval(function () {
            for (var i = 0; i < top.window.frames.length; i++) {
                // 创建子窗口
                var childWindow = top.window.frames[i].window;
                if (childWindow == window) {
                    console.log('一样')
                }
                console.log('轮询')
                //子iframe发送信息
                childWindow.postMessage("isRelateConfig", '*');
            }
        }, 1000);

    },

    /**
     * 判断是否有pcs预处理
     * @param designConfigId
     * @param sourceId
     * @param builderConfigTab
     * @param mask
     * @param productBomConfigId
     */
    judgeHavePcsConfig: function (mmvtId, mmvtCode, overrideConfigId = '') {
        var controller = this;
        JSSetLoading(true);
        if (overrideConfigId) {
            var filterData = Ext.JSON.encode([{
                "name": "materialMvOverrideConfig._id",
                "type": "number",
                "value": Number(overrideConfigId)
            }]);
            var jsonData = {
                clazz: 'com.qpp.cgp.domain.pcspreprocess.config.PageContentSchemaTemplatePreprocessConfig',
                materialMvOverrideConfig: {
                    _id: overrideConfigId,
                    clazz: 'com.qpp.cgp.domain.bom.MaterialMvOverrideConfig'
                },
                pcsPreprocessPlaceholderConfigs: []
            };
        } else {
            var filterData = Ext.JSON.encode([{
                "name": "sourceId",
                "type": "string",
                "value": mmvtId
            }]);
            var jsonData = {
                clazz: 'com.qpp.cgp.domain.pcspreprocess.config.PageContentSchemaTemplatePreprocessConfig',
                sourceId: mmvtId,
                sourceMvtCode: mmvtCode,
                pcsPreprocessPlaceholderConfigs: []
            };

        }
        var url = (adminPath + 'api/pagecontentschemapreprocessconfig' +
            '?page=1&start=0&limit=1000&filter=' + filterData);
        var method = 'GET';
        JSAjaxRequest(url, method, true, null, null, function (require, success, response) {
            if (success) {
                var pcsConfigId = '';
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var data = responseText.data;
                    if (Ext.isEmpty(data?.content)) {
                        Ext.Msg.confirm(i18n.getKey('prompt'), '当前的pcs配置为空，是否新建该配置?', function (select) {
                            if (select == 'yes') {
                                var url = adminPath + 'api/pagecontentschemapreprocessconfig';
                                JSAjaxRequest(url, "POST", true, jsonData, null, function (require, success, response) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        pcsConfigId = responseText.data.content[0]._id;
                                        JSSetLoading(false);
                                        controller.managerPcsPreprocessConfig(mmvtId, overrideConfigId, pcsConfigId);
                                    }
                                }, true);
                            } else {
                                JSSetLoading(false);
                            }
                        })
                    } else {
                        pcsConfigId = data.content[0]._id;
                        JSSetLoading(false);
                        controller.managerPcsPreprocessConfig(mmvtId, overrideConfigId, pcsConfigId);
                    }
                }
            }
        }, true);
    },
    /**
     *
     */
    managerPcsPreprocessConfig: function (sourceId, overrideConfigId = false, pcsConfigId) {
        var controller = this;
        var url = path + "partials/product/productconfig/productdesignconfig/pcspreprocessconfig/main.html" +
            "?PMVTId=" + sourceId +
            `&overrideConfigId=${overrideConfigId}` +
            `&pcsConfigId=${pcsConfigId}` +
            '&mvtType=mmvt';
        var title = i18n.getKey('manager') + i18n.getKey('pcs') + i18n.getKey('preprocess');
        if (overrideConfigId) {
            title = i18n.getKey('覆写') + i18n.getKey('pcs') + i18n.getKey('preprocess');
        }
        controller.addNewTab({
            url: url,
            title: title,
            refresh: true,
            closable: true,
            id: `pcspreprocessconfig_${overrideConfigId}`,
        });
    }
});
