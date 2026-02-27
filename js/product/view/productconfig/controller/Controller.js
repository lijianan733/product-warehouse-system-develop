Ext.define('CGP.product.view.productconfig.controller.Controller', {
    /**
     * 为window显示BuilderconfigTabs页面
     * @param {Ext.window.Window} window
     */
    previewBuilderConfigTabs: function (window) {
        Ext.Ajax.request({
            url: adminPath + 'api/productConfigs/products/' + window.productId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var response = Ext.JSON.decode(res.responseText);
                var success = response.success;
                var productConfigId = response.data.id;
                if (success == true) {
                    if (productConfigId != null) {
                        window.add(Ext.create('CGP.product.view.productconfig.ProductConfigTab', {
                            productId: window.productId,
                            productConfigId: productConfigId
                        }))
                    } else {
                        Ext.Msg.confirm('提示', 'builder配置为空，是否创建？', callback);

                        function callback(id) {
                            if (id === 'yes') {
                                Ext.Ajax.request({
                                    url: adminPath + 'api/productConfigs/products/' + window.productId,
                                    method: 'POST',
                                    jsonData: {},
                                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                    success: function (resp) {
                                        var response = Ext.JSON.decode(resp.responseText);
                                        var success = response.success;
                                        var productConfigId = response.data.id;
                                        window.add(Ext.create('CGP.product.view.productconfig.ProductConfigTab', {
                                            productId: window.productId,
                                            productConfigId: productConfigId
                                        }))
                                    }
                                })
                            } else {
                                window.close();
                            }
                        }
                    }
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        })
    },
    /*    /!**
         * 管理产品物料viewType
         * @param {Number} productConfigDesignId
         * @param {Ext.data.Model} productConfigDesignRecord productConfigDesign完整信息
         *!/
        managerProductMaterialViewType: function (productConfigDesignId, productConfigDesignRecord) {
            Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.ManagerProductMtViewType', {
                productConfigDesignId: productConfigDesignId,
                productConfigDesignRecord: productConfigDesignRecord
            }).show();
        },*/


    /**
     * 获取关联物料的materialPath
     * @param {Number} productBomConfigId productDesignConfig兼容的最新productBomConfig版本的ID
     * @param {String} materialPath
     */
    getMaterialPath: function (productBomConfigId, materialPath, component) {
        var spuIcon = path + 'ClientLibs/extjs/resources/themes/images/ux/S.png';
        var typeIcon = path + 'ClientLibs/extjs/resources/themes/images/ux/T.png';
        var url = adminPath + 'api/productConfigBoms/' + productBomConfigId;
        JSAjaxRequest(url, 'GET', true, false, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var materialId = responseText.data.productMaterialId;
                    var materialUrl = adminPath + 'api/materials/' + materialId;
                    JSAjaxRequest(materialUrl, 'GET', true, null, false, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                var data = responseText.data;
                                var materialName = data.name;
                                var materialId = data._id;
                                var type;
                                if (data.clazz == 'com.qpp.cgp.domain.bom.MaterialType') {
                                    type = 'MaterialType'
                                } else if (data.clazz == 'com.qpp.cgp.domain.bom.MaterialSpu') {
                                    type = 'MaterialSpu'
                                }
                                Ext.create('CGP.product.view.productconfig.productdesignconfig.view.BomTree', {
                                    materialPath: materialPath,
                                    root: {
                                        _id: materialId,
                                        clazz: data.clazz,
                                        name: materialName,
                                        type: type,
                                        icon: type == 'MaterialSpu' ? spuIcon : typeIcon
                                    },
                                    bbar: ['->', {
                                        xtype: 'button',
                                        text: i18n.getKey('confirm'),
                                        iconCls: 'icon_agree',
                                        handler: function () {
                                            var win = this.ownerCt.ownerCt;
                                            var selectNode = win.getComponent('bomTree').getSelectionModel().getSelection()[0];
                                            if (!Ext.isEmpty(selectNode)) {
                                                if (selectNode.get('type') == 'MaterialType' || selectNode.get('type') == 'MaterialSpu') {
                                                    var valueArr = selectNode.getPath('pathID').split("/");
                                                    valueArr.splice(0, 1);
                                                    var value

                                                    if (component.getName() == 'materialId') {
                                                        value = valueArr[valueArr.length - 1];
                                                    } else {
                                                        value = valueArr.join(',');

                                                    }
                                                    component.setValue(value);
                                                    win.close();
                                                } else {
                                                    Ext.Msg.alert('提示', '请选择一个物料');
                                                }
                                            } else {
                                                Ext.Msg.alert('提示', '请选择一个物料');
                                            }
                                        }
                                    }, {
                                        xtype: 'button',
                                        text: i18n.getKey('cancel'),
                                        iconCls: 'icon_cancel',
                                        handler: function () {
                                            var win = this.ownerCt.ownerCt;
                                            win.close();
                                        }
                                    }]
                                }).show();
                            }
                        }
                    })
                }
            }
        })
    },
    managerPageContentSchemaGroup: function (store, productConfigDesignRecord) {
        Ext.create('CGP.product.view.productconfig.productdesignconfig.view.ManagerPageContentSchemaGroup', {
            productConfigDesignRecord: productConfigDesignRecord,
            store: store
        }).show();
    },
    editPageContentSchemaGroupWin: function (record, store, productConfigDesignId, productConfigDesignRecord) {
        var me = this;
        var editOrNew;
        if (Ext.isEmpty(record)) {
            editOrNew = 'new'
        } else {
            editOrNew = 'edit'
        }
        Ext.create('CGP.product.view.productconfig.productdesignconfig.view.EditPageContentSchemaGroup', {
            editOrNew: editOrNew,
            record: record,
            store: store,
            productConfigDesignId: productConfigDesignRecord.getId(),
            productConfigDesignRecord: productConfigDesignRecord,
            controller: me
        }).show();
    },
    /**
     *新建pageCintentSchemaGroup
     * @param {Object} data 新增或修改的数据
     * @param {Ext.data.Store} store 产品物料pageContentSchemaGroup store
     * @param {Ext.window.Window} win 编辑窗口
     */
    addPageContentSchemaGroup: function (data, store, win) {
        Ext.Ajax.request({
            url: adminPath + 'api/pageContentSchemaGroups',
            method: 'POST',
            jsonData: data,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                var success = response.success;
                if (success) {
                    store.load();
                    win.close();
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        })
    },
    /**
     *修改pageCintentSchemaGroup
     * @param {Object} data 新增或修改的数据
     * @param {Ext.data.Store} store 产品物料pageContentSchemaGroup store
     * @param {Ext.window.Window} win 编辑窗口
     */
    updatePageContentSchemaGroup: function (data, store, win) {
        Ext.Ajax.request({
            url: adminPath + 'api/pageContentSchemaGroups/' + data['_id'],
            method: 'PUT',
            jsonData: data,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                var success = response.success;
                if (success) {
                    store.load();
                    win.close();
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        })
    },
    deletePageContentSchemaGroup: function (pageContentSchemaGroupID, store) {
        Ext.Msg.confirm('提示', '是否删除？', callback);

        function callback(id) {
            if (id === 'yes') {
                Ext.Ajax.request({
                    url: adminPath + 'api/pageContentSchemaGroups/' + pageContentSchemaGroupID,
                    method: 'DELETE',
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        var success = response.success;
                        if (success) {
                            store.load();
                        } else {
                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                        }
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                })
            }
        }
    },
    editBuilderLocation: function (store, record, editOrNew) {
        if (Ext.isEmpty(record)) {
            record = Ext.create('CGP.product.view.productconfig.productviewconfig.model.BuilderLocation', {
                title: "",
                sortOrder: "",
                locale: "",
                builderUrl: "",
                userPreviewUrl: "",
                clazz: "com.qpp.cgp.domain.product.config.LocaleBuilderLocationConfig",
                manufacturePreviewUrl: "",
                builderPublishStatus: 'UNCHANGED_NOTPUBLISH'
            });
        }
        Ext.create('CGP.product.view.productconfig.productviewconfig.view.EditBuilderConfig', {
            store: store,
            record: record,
            editOrNew: editOrNew
        }).show();
    },
    saveProductViewConfig: function (items, productViewCfgModel, mask, callFun) {
        var me = this, method = "POST", url;
        var data = {};
        Ext.Array.each(items, function (item) {
            if (item.name != 'builderLocations') {
                if (item.diyGetValue) {
                    data[item.name] = item.diyGetValue();
                } else {
                    data[item.name] = item.getValue();
                }
            }
            if (item.name == 'bomCompatibilities' || item.name == 'viewCompatibilities') {
                data[item.name] = item.getArrayValue();
            }
            if (productViewCfgModel != null) {
                data.builderConfig = productViewCfgModel.get('builderConfig');
                if (data.builderConfig) {
                    delete data.builderConfig?.fontDTOs;
                    delete data.builderConfig?.defaultFontDTO;
                    delete data.builderConfig?.builderLocationDTOs;
                    if (item.name == 'builderLocations') {
                        data.builderConfig.builderLocations = item.getSubmitValue();
                    }
                    if (item.name == 'fonts') {
                        data.builderConfig.fonts = item.getSubmitValue();
                    }
                    if (item.name == 'defaultFont') {
                        data.builderConfig.defaultFont = item.getValue();
                    }
                }
            }
        });
//		object.promotionId = 1;
        url = adminPath + 'api/productConfigViews';
        if (productViewCfgModel != null &&
            productViewCfgModel.modelName === "CGP.product.view.productconfig.productviewconfig.model.ProductViewCfgModel"
            && productViewCfgModel.get("id") != null) {

            data.id = productViewCfgModel.get("id");
            method = "PUT";
            url = url + "/" + data.id;
        }
        var request = {
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response, options) {
                var resp = Ext.JSON.decode(response.responseText);
                if (resp.success) {
                    mask.hide();
                    var id = resp.data.id;
                    callFun(id)
                } else {
                    mask.hide();
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + resp.data.message)
                }
            },
            failure: function (response, options) {
                var object = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + object.data.message);
            },
            callback: function () {
                mask.hide();
            }
        };

        Ext.Ajax.request(request);
    },
    saveBuilderConfig: function (data, mask) {
        Ext.Ajax.request({
            url: adminPath + 'api/builderConfigs/' + data['_id'],
            method: 'PUT',
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response, options) {
                mask.hide();
                var respData = Ext.JSON.decode(response.responseText);
                if (respData.success) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('savesuccess'))
                } else {
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + respData.data.message);
                }

            },
            failure: function (response, options) {
                mask.hide();
                var object = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + object.data.message);
            }
        })
    },
    /**
     * 在产品BOM配置中从物料ID直接点击查看物料详情
     * @param {String} materialId
     */
    checkMaterial: function (materialId) {
        var name;
        var id;
        var isLeaf;
        Ext.Ajax.request({
            url: adminPath + 'api/materials/' + materialId,
            method: 'GET',
            async: false,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (rep) {
                var response = Ext.JSON.decode(rep.responseText);
                if (response.success) {
                    var data = response.data;
                    name = data.name;
                    id = data['_id'];
                    isLeaf = data['leaf'];
                } else {
                    Ext.Msg.alert('提示', '请求失败！' + response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
        JSOpen({
            id: 'material' + '_edit',
            url: path + "partials/material/edit.html?materialId=" + id + '&isLeaf=' + isLeaf + '&parentId= &isOnly=true',
            title: i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
            refresh: true
        });
    },
    editMaterialTypeToSpuConfig: function (data, store, editOrNew, productConfigDesignId, productBomConfigId) {
        var me = this;
        Ext.create('CGP.product.view.productconfig.productdesignconfig.view.materialtypetospuconfigs.edit', {
            store: store,
            data: data,
            productBomConfigId: productBomConfigId,
            controller: me,
            productConfigDesignId: productConfigDesignId,
            editOrNew: editOrNew
        }).show();
    },
    deleteMaterialTypeToSpuConfig: function (materialTypeToSpuConfigId, store) {
        Ext.Msg.confirm('提示', '是否删除？', callback);

        function callback(id) {
            if (id === 'yes') {
                Ext.Ajax.request({
                    url: adminPath + 'api/materialTypeToSpuConfigs/' + materialTypeToSpuConfigId,
                    method: 'DELETE',
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        var success = response.success;
                        if (success) {
                            store.load();
                        } else {
                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                        }
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                })
            }
        }
    },
    updataMaterialTypeToSpuConfig: function (data, store, win) {
        Ext.Ajax.request({
            url: adminPath + 'api/materialTypeToSpuConfigs/' + data._id,
            method: 'PUT',
            jsonData: data,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (rep) {
                var response = Ext.JSON.decode(rep.responseText);
                if (response.success) {
                    store.load();
                    win.close();
                    Ext.Msg.alert('提示', '修改成功！');
                } else {
                    Ext.Msg.alert('提示', '请求失败！' + response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    newMaterialTypeToSpuConfig: function (data, store, win) {
        Ext.Ajax.request({
            url: adminPath + 'api/materialTypeToSpuConfigs',
            method: 'POST',
            jsonData: data,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (rep) {
                var response = Ext.JSON.decode(rep.responseText);
                if (response.success) {
                    store.load();
                    win.close();
                    Ext.Msg.alert('提示', '添加成功！');
                } else {
                    Ext.Msg.alert('提示', '请求失败！' + response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    searchGridCombo: function () {

        var queries = [];

        var items = this.ownerCt.items.items;

        var store = this.ownerCt.ownerCt.getStore();

        var params = {};

        for (var i = 0; i < items.length; i++) {
            var query = {};
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            query.name = items[i].name;
            if (!Ext.isEmpty(items[i].isLike) && !items[i].isLike) {
                query.value = items[i].getValue();
            } else if (Ext.isEmpty(items[i].isLike) || items[i].isLike) {
                query.value = '%' + items[i].getValue() + '%'
            }
            query.type = 'string';
            queries.push(query);
        }

        if (queries.length > 0) {
            store.proxy.extraParams = {
                filter: Ext.JSON.encode(queries)
            }
        } else {
            store.proxy.extraParams = null;
        }

        store.loadPage(1);


    },
    clearParams: function () {

        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();

        for (var i = 0; i < items.length; i++) {
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            items[i].setValue('');
        }

        store.proxy.extraParams = null;


    },
    selectMaterialPath: function (productBomConfigId, materialPath, jsonData, dataComp) {
        Ext.Ajax.request({
            url: adminPath + 'api/productConfigBoms/' + productBomConfigId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                var success = response.success;
                if (success) {
                    var materialId = response.data.productMaterialId;
                    Ext.Ajax.request({
                        url: adminPath + 'api/materials/' + materialId,
                        method: 'GET',
                        headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                        success: function (resp) {
                            var response = Ext.JSON.decode(resp.responseText);
                            var success = response.success;
                            if (success) {
                                var data = response.data;
                                var materialName = data.name;
                                var materialId = data._id;
                                var type;
                                if (data.clazz == 'com.qpp.cgp.domain.bom.MaterialType') {
                                    type = 'MaterialType'
                                } else if (data.clazz == 'com.qpp.cgp.domain.bom.MaterialSpu') {
                                    type = 'MaterialSpu'
                                }
                                Ext.create('CGP.product.view.productconfig.productdesignconfig.view.BomTree', {
                                    materialPath: materialPath,
                                    root: {
                                        _id: materialId,
                                        clazz: data.clazz,
                                        name: materialName,
                                        type: type,
                                        icon: type == 'MaterialSpu' ? '../productconfig/icon/S.png' : '../productconfig/icon/T.png'
                                    },
                                    bbar: ['->', {
                                        xtype: 'button',
                                        text: i18n.getKey('confirm'),
                                        handler: function () {
                                            var win = this.ownerCt.ownerCt;
                                            var selectNode = win.getComponent('bomTree').getSelectionModel().getSelection()[0];
                                            if (!Ext.isEmpty(selectNode)) {
                                                if (selectNode.get('type') == 'MaterialType' || selectNode.get('type') == 'MaterialSpu') {
                                                    var valueArr = selectNode.getPath('pathID').split("/");
                                                    valueArr.splice(0, 1);
                                                    var value = valueArr.join(',');
                                                    jsonData.materialPath = value;
                                                    Ext.Msg.confirm(i18n.getKey('prompt'), '是否要替换原有MaterialPath?', callback);

                                                    function callback(id) {
                                                        if (id == 'yes') {
                                                            dataComp.setValue(JSON.stringify(jsonData, null, "\t"));
                                                            win.close();
                                                        }
                                                    }
                                                } else {
                                                    Ext.Msg.alert('提示', '请选择一个物料');
                                                }
                                            } else {
                                                Ext.Msg.alert('提示', '请选择一个物料');
                                            }
                                        }
                                    }, {
                                        xtype: 'button',
                                        text: i18n.getKey('cancel'),
                                        handler: function () {
                                            var win = this.ownerCt.ownerCt;
                                            win.close();
                                        }
                                    }]

                                }).show();
                            } else {
                                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                            }
                        },
                        failure: function (resp) {
                            var response = Ext.JSON.decode(resp.responseText);
                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                        }
                    });
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        })
    },
    deleteImageIntegrationConfigs: function (materialTypeToSpuConfigId, store) {
        Ext.Msg.confirm('提示', '是否删除？', callback);

        function callback(id) {
            if (id === 'yes') {
                Ext.Ajax.request({
                    url: adminPath + 'api/imageIntegrationConfigs/' + materialTypeToSpuConfigId,
                    method: 'DELETE',
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        var success = response.success;
                        if (success) {
                            Ext.Msg.alert('提示', '删除成功');
                            store.load();
                        }
                    },
                    failure: function () {
                        Ext.Msg.alert('提示', '请求服务器失败！')
                    }
                })
            }
        }
    },
    editImageIntegrationConfigs: function (data, store, editOrNew, productConfigDesignId, productBomConfigIds, version) {
        var me = this;
        var tabpanel = window.parent.Ext.getCmp('builderConfigTab');
        var url = path + 'partials/product/productconfig/editImageIntegrationConfigs.html' +
            '?editOrNew=' + editOrNew + '&recordId=' + (data == null ? '' : data._id) + '&productConfigDesignId=' + productConfigDesignId;
        if (version) {
            url = path + 'partials/product/productconfig/editImageIntegrationConfigsV2.html' +
                '?editOrNew=' + editOrNew + '&recordId=' + (data == null ? '' : data._id) + '&productConfigDesignId=' + productConfigDesignId + '&productBomConfigId=' + productBomConfigIds;
        }
        var title = i18n.getKey(editOrNew) + i18n.getKey('基础PC');
        if (url.indexOf('V2') != -1) {
            title = i18n.getKey(editOrNew) + i18n.getKey('多用途PC');
        }
        var tab = tabpanel.getComponent('editImageIntegrationConfigs')
        if (tab == null) {
            var tab = tabpanel.add({
                id: 'editImageIntegrationConfigs',
                title: title,
                html: '<iframe id="tabs_iframe_' + 'edit' + '" src="' + url + '" width="100%" height="100%" frameBorder="0" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>',
                closable: true
            });
        } else {
            tab.setTitle(title);
            tab.update('<iframe id="tabs_iframe_' + 'edit' + '" src="' + url + '" width="100%" height="100%" frameBorder="0" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>');

        }
        tabpanel.setActiveTab(tab);

    },
    saveImageIntegrationConfigs: function (form, recordId) {
        var submitData = {};
        var field = form.items.items;
        for (var i = 0; i < field.length; i++) {
            var item = field[i];
            var name = field[i].getName();
            var value = '';
            if (item.diyGetValue) {
                value = item.diyGetValue();

            } else if (item.getValue) {
                value = item.getValue();
            }
            if (name == 'imagePageContentPaths') {
                var dataArray = [];
                for (var j = 0; j < field[i].gridConfig.store.data.length; j++) {
                    dataArray.push(field[i].gridConfig.store.getAt(j).get('value'));
                }
                value = dataArray;
            }
            if (name == 'pageContentEffectConfigs') {
                value = item.getSubmitValue();
            }
            submitData[name] = value;
        }
        submitData = Ext.Object.merge(submitData, submitData.definition);
        Ext.Object.each(submitData, function (key, value) {
            if (value == 0 || value == null) {
                delete submitData[key];
            }
        })
        delete submitData.definition;
        submitData['clazz'] = 'com.qpp.cgp.domain.product.config.ImageIntegrationConfig';
        var url = adminPath + 'api/imageIntegrationConfigs', method = 'POST';
        if (submitData._id) {
            url = adminPath + 'api/imageIntegrationConfigs/' + submitData._id;
            method = 'PUT';
        }
        JSAjaxRequest(url, method, true, submitData, null, function (require, success, response) {
            if (success) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    form.getComponent('_id').setValue(responseMessage.data['_id'])
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'));
                }
            }
        });
    },

    editImageUrl: function (pmvtId, record, store) {

        if (!pmvtId) {
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('PMVT must be set first'));
            return false;
        }
        var tip = 'edit';
        Ext.define("earymodel", {
            extend: 'Ext.data.Model',
            fields: [
                {
                    name: 'clazz',
                    type: 'string',
                    defaultValue: 'com.qpp.cgp.domain.product.config.ImageIntegrationEffectConfig'
                },
                {name: 'imagePageContentPaths', type: 'array'},
                {name: 'effect', type: 'string'}
            ]
        });
        if (Ext.isEmpty(record)) {
            record = Ext.create('earymodel');
            tip = 'create';
        }
        var pcspreprocessController = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.controller.Controller');
        var window = Ext.create('Ext.window.Window', {
            title: i18n.getKey(tip),
            width: 500,
            modal: true,
            layout: 'fit',
            maximizable: true,
            items: {
                xtype: 'form',
                autoScroll: true,
                defaults: {
                    margin: '10 25 5 25',
                    allowBlank: false,
                },
                layout: {
                    type: 'vbox',
                    align: 'center',
                    pack: 'center'
                },
                items: [
                    {
                        xtype: 'combo',
                        name: 'effect',
                        itemId: 'effect',
                        fieldLabel: i18n.getKey('用途(effect)'),
                        displayField: 'displayName',
                        valueField: 'value',
                        allowBlank: false,
                        width: '100%',
                        tipInfo: '用于筛选相同值的下单数据,如这里值为CMYK,则后台代码里面会取下单数据里面effect的值为CMYK的对应数据',
                        value: (record?.get('effect') ?? null),
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'displayName'],
                            data: [
                                {"value": 'CMYK', "displayName": i18n.getKey('CMYK')},
                                {"value": 'Preview', "displayName": i18n.getKey('Preview')}
                            ]
                        }),
                    },
                    {
                        xtype: 'arraydatafield',
                        name: 'imagePageContentPaths',
                        itemId: 'imagePageContentPaths',
                        allowBlank: false,
                        width: '100%',
                        fieldLabel: i18n.getKey('图片路径'),
                        value: record?.get('imagePageContentPaths') ?? [],
                        resultType: 'Array',//该组件获取结果和设置值的数据类型
                        diyInputComponent: [{
                            xtype: 'jsonpathselector',
                            name: 'selector',
                            margin: '10 25',
                            width: 450,
                            labelWidth: 60,
                            height: 80,
                            fieldLabel: i18n.getKey('selector'),
                            itemId: 'singleSelector',
                            rawData: pcspreprocessController.getPCSData(pmvtId), //xiu1
                        }]
                    },

                ],
                bbar: [
                    '->',
                    {
                        text: i18n.getKey('ok'),
                        itemId: 'okBtn',
                        iconCls: 'icon_agree',
                        handler: function (btn) {
                            var items = btn.ownerCt.ownerCt.items.items;

                            for (var i = 0; i < items.length; i++) {
                                if (items[i].isValid()) {
                                    var item = items[i];
                                    record.set(item.name, item.getValue());
                                } else {
                                    return;
                                }
                            }
                            if (tip == 'create') {
                                store.add(record);
                            }
                            window.close();
                        }
                    },
                    {
                        text: i18n.getKey('cancel'),
                        iconCls: 'icon_cancel',
                        handler: function (btn) {
                            window.close();
                        }
                    }]
            }
        }).show();

    },
    openEditImageUrlWindow: function (page, record, store) {
        var tip = 'edit';
        Ext.define("earymodel", {
            extend: 'Ext.data.Model',
            fields: [
                {name: 'imageUrl', type: 'string'},
                {name: 'value', type: 'string'}
            ]
        });
        if (Ext.isEmpty(record)) {
            record = Ext.create('earymodel');
            tip = 'create';
        }
        var pcspreprocessController = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.controller.Controller');
        var pmvtId = page.down('form').down('[itemId="mvtId"]').getValue();
        if (Ext.isEmpty(pmvtId)) {
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('PMVT must be set first'));
            return false;
        }
        var window = Ext.create('Ext.window.Window', {
            title: i18n.getKey(tip),
            height: 200,
            width: 450,
            modal: true,
            layout: 'fit',
            items: {
                xtype: 'form',
                padding: 5,
                border: 0,
                layout: 'fit',
                items: [
                    {
                        xtype: 'jsonpathselector',
                        labelAlign: "right",
                        itemId: 'image',
                        rawData: pcspreprocessController.getPCSData(pmvtId),
                        value: (record ? record.get('value') : null),
                    },
                ],
                bbar: ['->', {
                    text: i18n.getKey('ok'),
                    itemId: 'okBtn',
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var changedValue = this.ownerCt.ownerCt.down('jsonpathselector').diyGetValue();

                        if (tip == 'create') {
                            record.set('value', changedValue);
                            store.add(record);
                        } else {
                            record.set('value', changedValue);
                        }
                        window.close();
                    }
                },
                    {
                        text: i18n.getKey('cancel'),
                        iconCls: 'icon_cancel',
                        handler: function (btn) {
                            window.close();
                        }
                    }]
            }
        }).show();

    },

    addSingleProductCopyButton: function (p, productConfigId, url, isCopyBom) {
        var me = this,
            grid = p.grid,
            store = grid.store,
            configurationId = productConfigId,
            button = Ext.widget({
                xtype: 'button',
                text: i18n.getKey('copy') + i18n.getKey('config'),
                iconCls: 'icon_copy',
                handler: function () {
                    var selectItems = grid.getSelectionModel().getSelection();
                    if (selectItems.length == 0) {
                        Ext.Msg.alert(i18n.getKey('prompt'), '请选中需要复制的配置')
                        return;
                    }

                    function partCopyFun() {
                        JSSetLoading(true);
                        var version = selectItems[0].get('configVersion');
                        var requestUrl = adminPath + url + configurationId + '/' + version + '/duplication';
                        Ext.Ajax.request({
                            url: requestUrl,
                            method: 'POST',
                            headers: {
                                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                            },
                            success: function (response) {
                                JSSetLoading(false);
                                var responseMessage = Ext.JSON.decode(response.responseText);
                                if (responseMessage.success) {
                                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('copy') + i18n.getKey('success'), function () {
                                        store.load();
                                    });

                                } else {
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                }
                            },
                            failure: function (response) {
                                JSSetLoading(false);
                                var responseMessage = Ext.JSON.decode(response.responseText);
                                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                            }
                        });
                    }

                    if (isCopyBom) {
                        Ext.create('Ext.window.Window', {
                            layout: 'fit',
                            modal: true,
                            constrain: true,
                            title: i18n.getKey('选择复制策略'),
                            items: [
                                {
                                    xtype: 'errorstrickform',
                                    itemId: 'form',
                                    layout: 'vbox',
                                    autoScroll: true,
                                    items: [
                                        {
                                            xtype: 'combo',
                                            name: 'strategy',
                                            itemId: 'strategy',
                                            margin: '10 25 10 25',
                                            fieldLabel: i18n.getKey('复制策略'),
                                            editable: false,
                                            allowBlank: false,
                                            valueField: 'key',
                                            displayField: 'value',
                                            value: 'all',
                                            store: {
                                                fields: ['value', 'key'],
                                                data: [
                                                    {
                                                        value: '复制bom配置',
                                                        key: 'part'
                                                    },
                                                    {
                                                        value: '复制bom与关联配置',
                                                        key: 'all'
                                                    }
                                                ]
                                            },
                                            listeners: {
                                                change: function (combo, newValue, oldValue, eOpts) {
                                                    var form = combo.up('form'),
                                                        createNewMaterial = form.down('#createNewMaterial');

                                                    createNewMaterial.setVisible(newValue === 'all')
                                                    createNewMaterial.setDisabled(newValue !== 'all')
                                                }
                                            }
                                        },
                                        {
                                            xtype: 'radiogroup',
                                            itemId: 'createNewMaterial',
                                            name: 'createNewMaterial',
                                            fieldLabel: i18n.getKey('是否创建新物料'),
                                            allowBlank: false,
                                            margin: '10 25 10 25',
                                            width: 300,
                                            items: [
                                                {
                                                    boxLabel: '否',
                                                    name: 'createNewMaterial',
                                                    inputValue: false,
                                                    checked: true
                                                },
                                                {
                                                    boxLabel: '是',
                                                    name: 'createNewMaterial',
                                                    inputValue: true
                                                }

                                            ],
                                        }
                                    ]
                                }
                            ],
                            bbar: {
                                xtype: 'bottomtoolbar',
                                saveBtnCfg: {
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt,
                                            form = win.getComponent('form'),
                                            value = form.getValue(),
                                            {strategy, createNewMaterial} = value;
                                        const strategyGather = {
                                            all: function () {  //选择关联配置复制
                                                const productId = +JSGetQueryString('productId'),
                                                    versionProductAttributeId = +JSGetQueryString('attributeVersionId'),
                                                    productUrl = adminPath + 'api/products/list' +
                                                        '?page=1&start=0&limit=25' +
                                                        `&filter=[{"name":"id","value":${productId},"type":"number"}]`,
                                                    productData = me.getQuery(productUrl),
                                                    data = productData[0],
                                                    name = data['name'],
                                                    isSku = data['type'] === 'SKU',
                                                    selectData = selectItems[0]?.data,
                                                    bomId = selectData['id'],
                                                    mainPage = versionProductAttributeId ? 'main.html' : 'bomcopy.html'


                                                JSOpen({
                                                    id: 'copy_product',
                                                    url: path + `partials/product/productcopy/${mainPage}` +
                                                        '?productId=' + productId +
                                                        '&isSku=' + isSku +
                                                        '&bomId=' + bomId +
                                                        '&createNewMaterial=' + createNewMaterial +
                                                        '&versionProductAttributeId=' + versionProductAttributeId +
                                                        '&name=' + name,
                                                    title: i18n.getKey(`bom关联配置复制(${bomId})`),
                                                    refresh: true
                                                })
                                            },
                                            part: partCopyFun
                                        };
                                        strategyGather[strategy]();
                                        win.close();
                                    }
                                }
                            },
                        }).show();
                    } else {
                        partCopyFun();
                    }
                },
                width: 90
            })
        p.toolbar.insert(7, button);
    },
    /**
     * 创建PMVT条件本地上下文模板数据
     */
    buildPMVTContentData: function (productId, path) {
        var contentData = JSBuildProductContentData(productId, path);
        JSAddExtraContextData(contentData, path || 'args.context');
        return contentData;
    },

    getQuery: function (url, attributeVersionId) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, attributeVersionId);
        return data;
    },

    //修改
    editQuery: function (url, jsonData, isEdit) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, true, jsonData, successMsg, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText.data.content || responseText.data;
                }
            }
        }, true);
    },

    // 异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, successMsg) {
        var method = isEdit ? 'PUT' : 'POST';

        JSAjaxRequest(url, method, true, jsonData, successMsg, callFn, true, {
            timeout: 600000, //超时时间10分钟
        });
    },

    // 转换时间格式
    getEndTime: function (time) {
        if (!time) {
            return '未查询到信息 '
        }
        return Ext.Date.format(new Date(+time), 'Y/m/d G:i:s')
    },

    // 重写数据格式
    convertDataFormat: function (data) {
        var result = [];

        data.forEach(item => {
            const {copy, material, materialPath, productConfigBom, productDTO, versionedProductAttribute} = item

            result.push(
                {
                    productInfo: {
                        productName: productDTO['name'],
                        productId: productDTO['id'],
                        versionedProductAttributeId: versionedProductAttribute?._id
                    },
                    materialInfo: {
                        materialName: material['name'],
                        materialId: material['_id'],
                        materialPath: materialPath
                    },
                    bomConfigInfo: {
                        bomId: productConfigBom['id'],
                        description: productConfigBom['description']
                    },
                    copyInfo: {
                        status: copy,
                        info: 'aaaa',
                    }
                },
            )
        })

        return result;
    },

    //跳转物料
    jumpToMaterial: function (materialId) {
        JSOpen({
            id: 'materialpage',
            url: path + "partials/material/material.html?materialId=" + materialId,
            title: i18n.getKey('produce') + i18n.getKey('materialTree'),
            refresh: true
        })
    },

    //跳转产品
    jumpToProduct: function (productId, versionedProductAttributeId) {
        if (versionedProductAttributeId) {
            JSOpen({
                id: 'manageAttributeVersion',
                url: path + "partials/productattributeversion/main.html" +
                    "?productId=" + productId +
                    '&_id=' + versionedProductAttributeId,
                title: i18n.getKey('属性版本'),
                isCloseAddAttributeVersion: true,
                refresh: true
            });
        } else {
            JSOpen({
                id: 'productpage',
                url: path + 'partials/product/product.html?id=' + productId,
                title: i18n.getKey('product'),
                isCloseAddAttributeVersion: true,
                refresh: true
            })
        }
    },

    // 创建物料结构图
    createMaterialImage: function (materialId) {
        var url = adminPath + 'api/material/graphviz/' + materialId,
            title = '销售物料(' + materialId + ')的BOM结构图';
        JSCheckBOMSVG(url, title);
    },

    // 拷贝计价策略
    copyPriceStrategy: function (targetBomId, sourceBomId, value) {
        var controller = this,
            url = adminPath + 'api/productMaterialCopy/' + value['copyConfig'],
            result = Ext.Object.merge(value, {
                sourceBomId: sourceBomId,
                targetBomId: targetBomId,
            })

        controller.asyncEditQuery(url, result, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    console.log(responseText.data)
                }
            }
        }, '拷贝成功')
    },

    // 获取计价策略类型是否是v1策略
    getPriceStrategyTypeIsV1: function (targetBomId, sourceBomId, materialPath, type) {
        try {
            var controller = this,
                url = adminPath + `api/subCompentPriceConfigs/bomId` +
                    `?sourceBomId=${sourceBomId}&targetBomId=${targetBomId}&materialPath=${materialPath}`,
                data = controller.getQuery(url),
                {newProductPriceConfig} = data,
                productPriceConfigId = newProductPriceConfig['_id'],
                getConfigUrl = adminPath + 'api/newProductPriceConfigs/' + productPriceConfigId,
                newProductPriceConfigs = controller.getQuery(getConfigUrl),
                {priceConfigStrategy} = newProductPriceConfigs,
                result = null;

            if (newProductPriceConfigs) {
                result = priceConfigStrategy['clazz'] === 'com.qpp.cgp.domain.pricing.configuration.ProductPricingConfig'
            }

            return {
                isV1: result,
                enable: data['enable'],
                newProductPriceConfigs: newProductPriceConfigs
            };
        } catch (e) {
            return {
                isV1: false,
                enable: false,
                newProductPriceConfigs: null
            };
        }
    },

    // 获取成本策略类型
    getCostStrategy: function (targetBomId, sourceBomId, materialPath) {
        try {
            var controller = this,
                url = adminPath + `api/subcompentcostingconfigs/bomId` +
                    `?sourceBomId=${sourceBomId}&targetBomId=${targetBomId}&materialPath=${materialPath}`,
                data = controller.getQuery(url),
                {productCostingConfig} = data,
                productPriceConfigId = productCostingConfig['_id']

            return {
                enable: data['enable'],
                productPriceConfigId: productPriceConfigId
            };
        } catch (e) {
            return {
                enable: false,
                productPriceConfigId: null
            };
        }
    },

    // 获取计价策略
    getPriceStrategy: function (targetBomId, sourceBomId, materialPath) {
        try {
            var controller = this,
                url = adminPath + `api/subCompentPriceConfigs/bomId` +
                    `?sourceBomId=${sourceBomId}&targetBomId=${targetBomId}&materialPath=${materialPath}`,
                data = controller.getQuery(url),
                {newProductPriceConfig} = data,
                productPriceConfigId = newProductPriceConfig['_id'],
                getConfigUrl = adminPath + 'api/newProductPriceConfigs/' + productPriceConfigId,
                newProductPriceConfigs = controller.getQuery(getConfigUrl);

            return {
                type: newProductPriceConfigs['priceConfigStrategy']['clazz'] === 'com.qpp.cgp.domain.pricing.configuration.ProductPricingConfig' ? 'V1' : 'V2',
                enable: data['enable'],
                newProductPriceConfigs: newProductPriceConfigs
            };
        } catch (e) {
            return {
                type: false,
                enable: false,
                newProductPriceConfigs: null
            };
        }
    },

    // 获取计重策略
    getWeightStrategy: function (targetBomId, sourceBomId, materialPath) {
        var result = {
                type: false,
                enable: false,
            },
            controller = this,
            url = adminPath + `api/subcomponentproductweightconfigs` +
                `?sourceBomId=${sourceBomId}&targetBomId=${targetBomId}&materialPath=${materialPath}`,
            data = controller.getQuery(url)

        if (data) {
            var {weightConfig} = data,
                productPriceConfigId = weightConfig[0]['_id'],
                isClazzV1 = weightConfig[0]['clazz'] !== 'com.qpp.cgp.domain.product.newconfig.v2.NewProductWeightConfig';

            if (isClazzV1) {
                var priceConfigIds = weightConfig.map(item => {
                    return item['_id'];
                });
                result = {
                    type: isClazzV1 ? 'V1' : 'V2',
                    enable: data['enable'],
                    priceConfigId: priceConfigIds.join(','),
                }
            } else {
                console.log(productPriceConfigId);
                var getConfigUrl = adminPath + 'api/newproductweightconfigs/' + productPriceConfigId,
                    newProductPriceConfigs = controller.getQuery(getConfigUrl);

                result = {
                    type: isClazzV1 ? 'V1' : 'V2',
                    enable: data['enable'],
                    priceConfigId: newProductPriceConfigs?.value['_id'],
                }
            }
        }
        return result;
    },

    //创建执行条件
    createExecuteCondition: function (params, setData, callback) {
        const controller = Ext.create('CGP.productpartprice.controller.Controller'),
            {productId, materialPath} = params;
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('拷贝产品配置策略'),
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                        allowBlank: false
                    },
                    layout: 'vbox',
                    strategyType: 'fixQty',
                    diyGetValue: function () {
                        const me = this,
                            result = {},
                            items = me.items.items;
                        items.forEach(item => {
                            const {name} = item;
                            if (name) {
                                const value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                result[name] = value;
                            }
                        })
                        return result;
                    },
                    diySetValue: function (comp, data) {
                        const me = this,
                            items = me.items.items;
                        if (data) {
                            items.forEach(item => {
                                const {name} = item;
                                item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                            })
                        }
                    },
                    items: [
                        {
                            xtype: 'combo',
                            name: 'copyConfig',
                            itemId: 'copyConfig',
                            fieldLabel: i18n.getKey('拷贝策略'),
                            editable: false,
                            valueField: 'value',
                            displayField: 'display',
                            value: 'copyPrice',
                            store: Ext.create('Ext.data.Store', {
                                fields: [
                                    'value', 'display'
                                ],
                                data: [
                                    {
                                        value: 'copyPrice',
                                        display: i18n.getKey('计价策略'),
                                    },
                                    {
                                        value: 'copyWeight',
                                        display: i18n.getKey('计重策略'),
                                    },
                                    {
                                        value: 'copyCost',
                                        display: i18n.getKey('成本策略'),
                                    }
                                ]
                            })
                        },
                        controller.createConditionComp(productId, {
                            fieldLabel: i18n.getKey('执行条件'),
                            name: 'conditionDTO',
                            itemId: 'conditionDTO',
                        }),
                        {
                            xtype: 'textfield',
                            name: 'condition',
                            itemId: 'condition',
                            allowBlank: true,
                            hidden: true,
                            diyGetValue: function () {
                                var me = this,
                                    formCfg = me.ownerCt,
                                    condition = formCfg.getComponent('conditionDTO'),
                                    data = condition.diyGetValue();

                                if (data) {
                                    var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                        contextStore: Ext.data.StoreManager.get('contextStore')
                                    });

                                    var controller = conditionController.builderController(data);

                                    data = controller.generate();
                                }

                                return data;
                            },
                            diySetValue: function (data) {
                                var me = this;
                                me.originalData = data;
                            },
                            fieldLabel: i18n.getKey('conditionDTO'),
                        },
                        {
                            xtype: 'textfield',
                            name: 'materialPath',
                            itemId: 'materialPath',
                            allowBlank: true,
                            hidden: true,
                            value: materialPath
                        },
                        {
                            xtype: 'booleancombo',
                            name: 'enable',
                            itemId: 'enable',
                            allowBlank: true,
                            hidden: true,
                            value: true
                        }
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            if (setData) {
                                comp.diySetValue(setData);
                            }
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            value = form.diyGetValue();

                        if (form.isValid()) {
                            callback(value, win);
                        }
                    }
                }
            },
        }).show();
    },


    // 请求拷贝子产品 (带校验)
    createCopyProduct: function (result, callback) {
        var controller = this,
            url = adminPath + 'api/productMaterialCopy/check/copy';

        controller.asyncEditQuery(url, result, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    console.log(responseText.data)
                    controller.createCopyEditAttribute(responseText.data, callback);
                }
            }
        }, false)
    },

    // 创建拷贝修改属性
    createCopyEditAttribute: function (data, successCallBack) {
        const me = this,
            {materialFromProductDTO, productMaterialCopyResult} = data;

        // 判断拷贝是否存在冲突
        if (!productMaterialCopyResult) {
            me.createConditionComp(materialFromProductDTO, successCallBack);
        } else {
            successCallBack && successCallBack()
        }
    },


    // 创建拷贝冲突win
    createConditionComp: function (data, successCallBack) {
        var controller = this;
        return Ext.create('Ext.ux.form.field.CreateWindow', {
            width: 1000,
            layout: 'fit',
            modal: true,
            constrain: true,
            autoScroll: true,
            title: i18n.getKey('修改_拷贝中出现冲突的属性code'),
            defaults: {},
            maxHeight: 600,
            diyGetValue: function () {
                var me = this,
                    form = me.getComponent('form'),
                    tabpanel = form.getComponent('tabpanel');

                return tabpanel.diyGetValue();
            },
            diySetValue: function (data) {
                var me = this,
                    form = me.getComponent('form'),
                    tabpanel = form.getComponent('tabpanel')

                tabpanel.diySetValue(data);
            },
            formConfig: {
                layout: 'fit',
                defaults: {},
                margin: 0,
                autoScroll: true,
                items: [
                    {
                        xtype: 'tabpanel',
                        itemId: 'tabpanel',
                        layout: 'fit',
                        margin: 0,
                        diyGetValue: function () {
                            var me = this,
                                result = {},
                                items = me.items.items;

                            items.forEach(item => {
                                var {name, disabled} = item;
                                if (!disabled) {
                                    result[name] = item.diyGetValue();
                                }
                            })

                            return result;
                        },
                        diySetValue: function (data) {
                            var me = this,
                                items = me.items.items;

                            items.forEach(item => {
                                var value = data[item.name];
                                item.data = value;
                                item.diySetValue(value);
                                item.setDisabled(!item.isVisibleComp(value));
                            })
                        },
                        defaults: {
                            setUxFieldSet: function (data) {
                                var {attrsCodeConflictType, attrsCodes} = data,
                                    typeGather = {
                                        CONFIG: '可配置属性',
                                        PROFILE: '产品属性profile',
                                        DESC: '描述属性',
                                        AMVT: 'AMVT',
                                    },
                                    typeText = typeGather[attrsCodeConflictType];
                                return {
                                    xtype: 'uxfieldset',
                                    width: '98%',
                                    title: JSCreateFont('green', true, typeText),
                                    name: attrsCodeConflictType,
                                    itemId: attrsCodeConflictType,
                                    collapsible: true,
                                    autoScroll: true,
                                    margin: '10 25 20 25',
                                    layout: {
                                        type: 'column',
                                        columns: 2
                                    },
                                    defaults: {
                                        width: 300,
                                        margin: '10 5 10 5',
                                    },
                                    isValid: function () {
                                        var me = this,
                                            items = me.items.items;

                                        return items.every(item => {
                                            return item.isValid ? item.isValid() : true;
                                        })
                                    },
                                    setFieldContainer: function (params) {
                                        const {item, needModify, newCls, newTooltip, code} = params;
                                        return {
                                            xtype: 'uxfieldcontainer',
                                            layout: 'hbox',
                                            name: item,
                                            itemId: item,
                                            width: 410,
                                            diyGetValue: function () {
                                                var me = this,
                                                    comp = me.getComponent(item + '_text'),
                                                    value = comp.getValue();

                                                return {
                                                    code: value,
                                                    needModify: needModify,
                                                }
                                            },
                                            items: [
                                                {
                                                    xtype: 'textfield',
                                                    name: item,
                                                    labelWidth: 140,
                                                    itemId: item + '_text',
                                                    value: code,
                                                    fieldLabel: item,
                                                    allowBlank: false,
                                                    listeners: {
                                                        change: function (comp, newValue) {
                                                            var container = comp.ownerCt,
                                                                icon = container.getComponent('iconId'),
                                                                isOriginalValue = newValue === code,
                                                                iconCls = isOriginalValue ? newCls : 'icon_verify',
                                                                toolTip = isOriginalValue ? newTooltip : '待验证';

                                                            icon.setIconCls(iconCls);
                                                            icon.setTooltipV2(toolTip);
                                                        }
                                                    }
                                                },
                                                {
                                                    xtype: 'button',
                                                    margin: '5 0 0 5',
                                                    itemId: 'iconId',
                                                    componentCls: "btnOnlyIcon",
                                                    iconCls: newCls,
                                                    setTooltipV2: function (value) {
                                                        var me = this;
                                                        me.setTooltip(`${value},点击可编辑原属性code`);
                                                    },
                                                    tooltip: `${newTooltip},点击可编辑原属性code`,
                                                    handler: function (btn) {
                                                        var container = btn.ownerCt,
                                                            text = container.getComponent(item + '_text');

                                                        text.setValue(item);
                                                    }
                                                }
                                            ]
                                        }
                                    },
                                    diySetValue: function (data) {
                                        var me = this;

                                        Object.keys(data).forEach(item => {
                                            var value = data[item],
                                                {code, needModify} = value,
                                                iconClsGather = {
                                                    false: {
                                                        iconCls: 'icon_accept',
                                                        tooltip: i18n.getKey('已验证通过'),
                                                    },
                                                    true: {
                                                        iconCls: 'icon_errorInfo',
                                                        tooltip: i18n.getKey('验证未通过,需修改'),
                                                    }
                                                },
                                                {iconCls, tooltip} = iconClsGather[needModify],
                                                newCls = code ? iconCls : 'icon_verify',
                                                newTooltip = code ? tooltip : '待验证';

                                            me.add(me.setFieldContainer({
                                                code,
                                                item,
                                                newCls,
                                                needModify,
                                                newTooltip,
                                            }))
                                        })
                                    },
                                    diyGetValue: function () {
                                        var me = this,
                                            items = me.items.items,
                                            result = {};

                                        items.forEach(item => {
                                            var {name} = item;
                                            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                        })
                                        return result;
                                    },
                                    legendItemConfig: {
                                        disabledBtn: {
                                            hidden: true,
                                            disabled: true,
                                            isUsable: true,//初始化时，是否是禁用
                                        },
                                        deleteBtn: {
                                            hidden: true,
                                            disabled: true,
                                        },
                                    },
                                    listeners: {
                                        afterrender: function (comp) {
                                            comp.diySetValue(attrsCodes);
                                        }
                                    },
                                    items: []
                                }
                            },
                            changeResultData: function (data) {
                                var result = []
                                Object.keys(data).forEach(key => {
                                    result.push({
                                        attrsCodeConflictType: key,
                                        attrsCodes: data[key]
                                    })
                                })

                                return result;
                            },
                        },
                        items: [
                            {
                                xtype: 'panel',
                                name: 'sourceConfigDTOs',
                                itemId: 'sourceConfigDTOs',
                                layout: "vbox",
                                title: i18n.getKey('源'),
                                autoScroll: true,
                                diyGetValue: function () {
                                    var me = this,
                                        {data} = me,
                                        result = {},
                                        items = me.items.items;

                                    items.forEach(item => {
                                        var name = item.name;
                                        result[name] = item.diyGetValue();
                                    })

                                    return [Ext.Object.merge(data[0], {
                                        attrsCodeConflictInfoDTOS: me.changeResultData(result)
                                    })];
                                },
                                isVisibleComp: function (data) {
                                    var result = true;

                                    data.forEach(item => {
                                        var {attrsCodeConflictInfoDTOS} = item
                                        result = !!attrsCodeConflictInfoDTOS.length;
                                    })

                                    return result;
                                },
                                diySetValue: function (data) {
                                    var me = this;

                                    data.forEach(item => {
                                        var {attrsCodeConflictInfoDTOS} = item,
                                            isShow = attrsCodeConflictInfoDTOS.length
                                        me.setVisible(isShow);
                                        attrsCodeConflictInfoDTOS.forEach(item => {
                                            me.add(me.setUxFieldSet(item));
                                        })
                                    })
                                },
                                items: [],
                            },
                            {
                                xtype: 'panel',
                                name: 'targetConfigDTO',
                                itemId: 'targetConfigDTO',
                                layout: "vbox",
                                title: i18n.getKey('目标'),
                                autoScroll: true,
                                hidden: true,
                                diyGetValue: function () {
                                    var me = this,
                                        {data} = me,
                                        result = {},
                                        items = me.items.items;

                                    items.forEach(item => {
                                        var name = item.name;
                                        result[name] = item.diyGetValue();
                                    })

                                    return Ext.Object.merge(data, {
                                        attrsCodeConflictInfoDTOS: me.changeResultData(result)
                                    });
                                },
                                isVisibleComp: function (data) {
                                    var {attrsCodeConflictInfoDTOS} = data;

                                    return !!attrsCodeConflictInfoDTOS.length;
                                },
                                diySetValue: function (data) {
                                    var me = this,
                                        {attrsCodeConflictInfoDTOS} = data,
                                        isShow = attrsCodeConflictInfoDTOS.length

                                    me.setVisible(isShow);
                                    attrsCodeConflictInfoDTOS.forEach(item => {
                                        me.add(me.setUxFieldSet(item));
                                    })
                                },
                                items: []
                            },
                        ]
                    }
                ]
            },
            bbarConfig: {
                saveBtnCfg: {
                    text: i18n.getKey('submit'),
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            value = win.diyGetValue(),
                            result = Ext.Object.merge(data, value)

                        if (form.isValid()) {
                            console.log(result);
                            controller.createCopyProduct(result, successCallBack);
                            win.close();
                        }
                    }
                },
                /*cancelBtnCfg: {
                    text: i18n.getKey('set'),
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            fields = form.form.getFields().items;

                        fields.forEach(item => {
                            item.setValue(JSGetUUID())
                        })
                    }
                }*/
            },
            listeners: {
                afterrender: function (win) {
                    win.diySetValue(data);
                }
            }
        }).show()
    }
});
