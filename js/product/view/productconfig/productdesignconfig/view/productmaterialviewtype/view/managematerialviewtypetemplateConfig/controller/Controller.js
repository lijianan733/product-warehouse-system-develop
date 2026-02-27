/**
 * Created by nan on 2020/2/20.
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.managematerialviewtypetemplateConfig.controller.Controller', {
        /**
         * 保存操作
         */
        saveTemplateConfig: function (win, submitdata, mvtData, createOrEdit, grid) {
            win.el.mask('保存中...');
            //如果是新建的话，要在创建template后，在修改mvt
            var method = 'POST';
            var mvtId = win.mvtData._id;
            var url = adminPath + 'api/templateConfigController/' + mvtId;
            if (createOrEdit == 'edit') {
                url = url + '/' + win.record.getId();
                method = 'PUT';
            }
            JSAjaxRequest(url, method, false, submitdata, '', function (require, success, response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    if (createOrEdit == 'create') {
                        var newTemplateID = responseMessage.data._id;
                        //判断是smvt的，还是普通的pmvt
                        var mvtUrl = null;
                        if (mvtData.clazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {//pmvt
                            mvtUrl = adminPath + 'api/productMaterialViewTypes/' + mvtData._id
                        } else if (mvtData.clazz == 'com.qpp.cgp.domain.bom.MaterialMvt') {//mmvt
                            mvtUrl = adminPath + 'api/materialMvts/' + mvtData._id
                        } else {//smvt
                            mvtUrl = adminPath + 'api/simplifyMaterialViewType/' + mvtData._id
                        }
                        //如果有覆写配置id，则单独保存，不存进MVT的模板数组里面
                        if (JSGetQueryString('overrideConfigId')) {
                            win.close();
                            grid.store.load();
                        } else {
                            if (mvtData.productMaterialViewTemplateConfigIds) {
                            } else {
                                mvtData.productMaterialViewTemplateConfigIds = [];
                            }
                            mvtData.productMaterialViewTemplateConfigIds.push(newTemplateID);
                            grid.store.params = {
                                filter: Ext.JSON.encode([{
                                    name: 'includeIds',
                                    type: 'string',
                                    value: '[' + mvtData.productMaterialViewTemplateConfigIds.toString() + ']'
                                }])
                            };
                            grid.store.proxy.extraParams = grid.store.params;
                            JSAjaxRequest(mvtUrl, 'PUT', false, mvtData, '保存成功！', function (require, success, response) {
                                if (success) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    if (responseMessage.success) {
                                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                                            win.close();
                                            grid.store.load();
                                        });
                                    }
                                }
                            });
                        }
                    } else {
                        win.el.unmask();
                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                            grid.store.load();
                            win.close();
                        });
                    }
                } else {
                    win.el.unmask();
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            }, true);

        },
        /**
         *删除操作，
         * 不是真的删除templateConfig,只是去除掉mvt上的引用
         *
         */
        deleteTemplateConfig: function (deleteConfigIds, mvtData, grid) {
            //判断是smvt的，还是普通的pmvt
            var mvtUrl = null;
            if (mvtData.clazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {//pmvt
                mvtUrl = adminPath + 'api/productMaterialViewTypes/' + mvtData._id;
            } else if (mvtData.clazz == 'com.qpp.cgp.domain.simplifyBom.SimplifyMaterialViewType') {//smvt
                mvtUrl = adminPath + 'api/simplifyMaterialViewType/' + mvtData._id;
            } else if (mvtData.clazz == 'com.qpp.cgp.domain.bom.MaterialMvt') {//mmvt
                mvtUrl = adminPath + 'api/materialMvts/' + mvtData._id;
            }
            for (var i = 0; i < mvtData.productMaterialViewTemplateConfigIds.length; i++) {
                for (var j = 0; j < deleteConfigIds.length; j++) {
                    if (mvtData.productMaterialViewTemplateConfigIds[i].toString() == deleteConfigIds[j].toString()) {
                        mvtData.productMaterialViewTemplateConfigIds.splice(i, 1);
                        i--;
                        break;
                    }
                }
            }
            grid.store.params = {
                filter: Ext.JSON.encode([{
                    name: 'includeIds',
                    type: 'string',
                    value: '[' + mvtData.productMaterialViewTemplateConfigIds.toString() + ']'
                }])
            };
            grid.store.proxy.extraParams = grid.store.params;
            JSAjaxRequest(mvtUrl, "PUT", false, mvtData, null, function (require, success, response) {
                if (success) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (responseMessage.success) {
                        grid.store.load();
                    }
                }
            })
        },
        /**
         * 真的删除模板配置,覆写配置上关联的模板配置，直接删了
         */
        deleteTemplateConfigV2: function (configId, grid) {
            var url = adminPath + `api/templateConfigController/${configId}`;
            JSAjaxRequest(url, "DELETE", true, null, null, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        grid.store.load();
                    }
                }
            }, true);

        },
        /**
         * 配置分组id,模板类型，文件类型
         * @param grid
         * @param mvtData
         */
        showBaseConfigWindow: function (grid, mvtData, record) {
            var mvtType = JSGetQueryString('mvtType')
            Ext.widget('templateconfigwindow', {
                lastWin: this,
                createOrEdit: record ? 'edit' : 'create',
                mvtData: mvtData,
                // 不需要拿到表单
                data: record?.getData(),
                record: record,
                // 需要拿到表格
                grid: grid,
                mvtType: mvtType
            }).show(null, function () {
                this.center();
            });
        },
        /**
         *
         * @param groupId
         * @returns {Array}
         */
        getTemplateByGroupId: function (groupId) {
            var templateArr = [];
            var url = encodeURI(adminPath + 'api/templateConfigController?page=1&limit=10&filter=' + Ext.JSON.encode([{
                "name": "groupId",
                "value": groupId,
                "type": "string"
            }]));
            var method = 'GET';
            Ext.Ajax.request({
                url: url,
                method: method,
                async: false,
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                success: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (responseMessage.success) {
                        templateArr = responseMessage.data.content;
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                },
                failure: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            });

            return templateArr;
        },
        /**
         * 构建pmvt模板下载使用的上下文
         * @param productId
         * @returns {[]}
         */
        buildPMVTTContentData: function (productId) {
            var contentData = [];
            contentData = JSBuildProductContentData(productId, 'args.context.attributeValueContext');
            return contentData;
        }

    }
)
