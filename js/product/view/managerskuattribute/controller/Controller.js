Ext.Loader.syncRequire([
    'CGP.productpartprice.view.conditionComp',
    'CGP.productattributeversion.view.AttributeGridField',
    'CGP.product.view.productattributeprofile.store.ProfileStore',
    'CGP.product.view.managerskuattribute.model.SkuAttribute'
])
Ext.define('CGP.product.view.managerskuattribute.controller.Controller', {

    /**
     * 打开管理Sku属性约束界面
     * @param {Ext.tab.Panel} tab 属性约束界面的容器tab
     * @param {Number} skuAttriId Sku属性Id
     * @param {Number} configurableId 可配置产品Id
     * @param {Ext.data.Store} store Sku属性约束的store
     */
    id: '',
    tab: '',
    managerSkuAttriConstraint: function (tab, skuAttriId, configurableId, store, inputType) {
        var me = this;
        var inputTypeClazz = (Ext.Array.contains(['DropList', 'CheckBox', 'RadioButtons', 'Color'], inputType)) ? 'com.qpp.cgp.domain.product.attribute.constraint2.single.DiscreteValueConstraint' : 'com.qpp.cgp.domain.product.attribute.constraint2.single.ContinuousValueConstraint';
        var skuAttriConstraintGrid = Ext.getCmp('managerSkuAttriConstraint');
        if (skuAttriConstraintGrid) {
            tab.setActiveTab(skuAttriConstraintGrid);
            skuAttriConstraintGrid.inputType = inputType;
            skuAttriConstraintGrid.skuAttributeId = skuAttriId;
            skuAttriConstraintGrid.store.proxy.url = adminPath + 'api/skuAttributes/' + skuAttriId + '/constraints/v2/';
            skuAttriConstraintGrid.setTitle(i18n.getKey('managerSkuAttriConstraint') + '(' + skuAttriId + ')');
            skuAttriConstraintGrid.getView().refresh();
            skuAttriConstraintGrid.store.load();
            if (inputTypeClazz == 'com.qpp.cgp.domain.product.attribute.constraint2.single.DiscreteValueConstraint') {
                skuAttriConstraintGrid.headerCt.items.items[4].hide();
                skuAttriConstraintGrid.headerCt.items.items[5].hide();
                skuAttriConstraintGrid.headerCt.items.items[6].show();
            } else {
                skuAttriConstraintGrid.headerCt.items.items[4].show();
                skuAttriConstraintGrid.headerCt.items.items[5].show();
                skuAttriConstraintGrid.headerCt.items.items[6].hide();

            }
        } else {
            skuAttriConstraintGrid = Ext.create('CGP.product.view.managerskuattribute.view.ManagerSkuAttrConstraint', {
                skuAttributeId: skuAttriId,
                controller: me,
                id: 'managerSkuAttriConstraint',
                itemId: 'managerSkuAttriConstraint',
                store: store,
                tabPanel: tab,
                configurableId: configurableId,
                inputType: inputType
            });
            var panel = tab.add(skuAttriConstraintGrid);
            tab.setActiveTab(panel);
        }
    },
    /**
     *
     * @param tab
     * @param skuAttriId
     * @param productId
     * @param store skuAttribute的store
     * @param inputType skuAttribute的store
     */
    managerSkuAttriConstraintV2: function (tab, skuAttriId, productId, skuAttributeStore, inputType, record) {
        var me = this;
        var skuAttriConstraintGridV2 = tab.getComponent('ManagerSkuAttrConstraintV2');
        if (skuAttriConstraintGridV2) {
            tab.remove(skuAttriConstraintGridV2);
        }
        skuAttriConstraintGridV2 = Ext.create('CGP.product.view.managerskuattribute.view.ManagerSkuAttrConstraintV2', {
            skuAttributeId: skuAttriId,
            itemId: 'ManagerSkuAttrConstraintV2',
            productId: productId,
            skuAttribute: record.getData(),
            inputType: inputType,
            skuAttributeStore: skuAttributeStore
        });
        tab.add(skuAttriConstraintGridV2);
        tab.setActiveTab(skuAttriConstraintGridV2);
    },

    /**
     * 新建约束时选择需要新建约束的类型
     * @param {Number} skuAttributeId Sku属性Id
     * @param {Ext.data.Store} store Sku属性约束的store
     * @param {Number} configurableId 可配置产品Id
     * @param {Ext.tab.Panel} tab 属性约束界面的容器tab
     */
    selectConstraintType: function (skuAttributeId, store, recordId, tab, createOrEdit, inputType, data, configurableId) {
        var createOrEdit = createOrEdit;
        var inputTypeClazz = (Ext.Array.contains(['DropList', 'CheckBox', 'RadioButtons', 'Color'], inputType)) ? 'com.qpp.cgp.domain.product.attribute.constraint2.single.DiscreteValueConstraint' : 'com.qpp.cgp.domain.product.attribute.constraint2.single.ContinuousValueConstraint';
        var controller = Ext.create('CGP.product.view.managerskuattribute.skuattributeconstrainter.controller.Controller');
        var EditContinuousValueConstraintForm = Ext.create('CGP.product.view.managerskuattribute.skuattributeconstrainter.view.EditContinuousValueConstraintForm', {
            skuAttributeId: skuAttributeId,
            configurableId: configurableId,
            createOrEdit: createOrEdit,
            inputTypeClazz: inputTypeClazz,
            recordId: recordId,
            id: 'EditContinuousValueConstraintForm',
            tab: tab,
            listeners: {
                'afterrender': function () {
                    if (createOrEdit == 'edit') {
                        controller.setContinuousFormValue(EditContinuousValueConstraintForm, data);//第二个参数需要传入record的数据
                    }
                }
            }
        });
        var EditDiscreteValueConstraintForm = Ext.create('CGP.product.view.managerskuattribute.skuattributeconstrainter.view.EditDiscreteValueConstraintForm', {
            skuAttributeId: skuAttributeId,
            createOrEdit: createOrEdit,
            configurableId: configurableId,
            inputTypeClazz: inputTypeClazz,
            recordId: recordId,
            tab: tab,
            id: 'EditDiscreteValueConstraintForm',
            listeners: {
                'afterrender': function () {
                    if (createOrEdit == 'edit') {
                        controller.setDiscreteFormValue(EditDiscreteValueConstraintForm, data);
                        EditDiscreteValueConstraintForm.items.items[3].isValid();
                    }
                }
            }
        });
        var panel = tab.getComponent('EditAtrributeConstraintPanel');
        if (Ext.isEmpty(panel)) {
            var panel = Ext.create('Ext.panel.Panel', {
                layout: 'fit',
                title: i18n.getKey(createOrEdit) + i18n.getKey('skuAttriConstraint'),
                id: 'EditAtrributeConstraintPanel',
                closable: true,//是否显示关闭按钮,
                autoScroll: true
            });
            if (inputTypeClazz == 'com.qpp.cgp.domain.product.attribute.constraint2.single.DiscreteValueConstraint') {
                panel.add(EditDiscreteValueConstraintForm);

            } else {
                panel.add(EditContinuousValueConstraintForm);
            }
            tab.add(panel);
            tab.setActiveTab(panel);
        } else {
            tab.remove(panel);
            var panel = Ext.create('Ext.panel.Panel', {
                layout: 'fit',
                title: i18n.getKey(createOrEdit) + i18n.getKey('skuAttriConstraint'),
                id: 'EditAtrributeConstraintPanel',
                closable: true,//是否显示关闭按钮,
                autoScroll: true
            });
            if (inputTypeClazz == 'com.qpp.cgp.domain.product.attribute.constraint2.single.DiscreteValueConstraint') {
                EditDiscreteValueConstraintForm.configurableId = configurableId;
                panel.add(EditDiscreteValueConstraintForm);

            } else {
                EditDiscreteValueConstraintForm.configurableId = configurableId;
                panel.add(EditContinuousValueConstraintForm);
            }
            tab.add(panel);
            tab.setActiveTab(panel);
        }
    },
    /**
     * 编辑属性约束
     * @param {String} editOrNew 分辨编辑或新建
     * @param {String} constraintType 约束的类型
     * @param {Number} skuAttributeId Sku属性Id
     * @param {Ext.window.Window} selectTypeWin 选择属性约束类型的窗口
     * @param {Ext.data.Store} store Sku属性约束的store
     * @param {Ext.data.Model} record 需要编辑的Model
     * @param {Number} configurableId 可配置产品Id
     * @param {Ext.tab.Panel} tab 属性约束界面的容器tab
     */
    editConstraintWin: function (editOrNew, constraintType, skuAttributeId, selectTypeWin, store, record, configurableId, tab) {
        var me = this;
        var editConstraintWin;
        editConstraintWin = Ext.getCmp('editConstraint');
        if (editConstraintWin) {
            tab.remove(editConstraintWin);
            //editConstraintWin.getStore().proxy.url = adminPath + 'api/skuAttributes/'+skuAttriId+'/constraints';
            //editConstraintWin.getStore().load();
        }
        editConstraintWin = Ext.create('CGP.product.view.managerskuattribute.view.edit.EditConstraintWin', {
            editOrNew: editOrNew,
            store: store,
            constraintType: constraintType,
            selectTypeWin: selectTypeWin,
            configurableId: configurableId,
            skuAttributeId: skuAttributeId,
            record: record,
            controller: me
        });
        tab.add(editConstraintWin);
        tab.setActiveTab(editConstraintWin);
    },
    /**
     * 新建属性约束
     * @param {Ext.form.Panel} editWin 编辑属性的窗口
     * @param {Ext.window.Window} selectTypeWin 选择属性约束类型的窗口
     * @param {Ext.data.Store} store Sku属性约束的store
     * @param {Json} data 提交的数据
     */
    createContraint: function (editWin, selectTypeWin, store, data) {
        Ext.Ajax.request({
            url: adminPath + 'api/skuAttributeConstraints',
            method: 'POST',
            jsonData: data,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    editWin.getComponent('id').setValue(data._id);
                    editWin.setTitle(i18n.getKey('edit') + i18n.getKey('constraint') + '(' + data._id + ')');
                    if (!Ext.isEmpty(selectTypeWin)) {
                        selectTypeWin.close();
                    }
                    store.load();
                    Ext.Msg.alert('提示', '添加成功!')
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    /**
     * 删除属性约束
     * @param {Ext.data.Store} store Sku属性约束的store
     * @param {String} constraintId 需要删除的属性约束ID
     */
    deleteContraint: function (store, constraintId) {
        Ext.Msg.confirm('提示', '删除成功!');
        Ext.Ajax.request({
            url: adminPath + 'api/skuAttributeConstraints/' + constraintId,
            method: 'DELETE',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    store.load();
                    Ext.Msg.alert('提示', '删除成功!')
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    /**
     * 更新属性约束
     * @param {Ext.form.Panel} editWin 编辑属性的窗口
     * @param {Ext.window.Window} selectTypeWin 选择属性约束类型的窗口
     * @param {Ext.data.Store} store Sku属性约束的store
     * @param {Json} data 提交的数据
     */
    updateContraint: function (editWin, selectTypeWin, store, data) {
        Ext.Ajax.request({
            url: adminPath + 'api/skuAttributeConstraints/' + data['_id'],
            method: 'PUT',
            jsonData: data,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    if (!Ext.isEmpty(selectTypeWin)) {
                        selectTypeWin.close();
                    }
                    store.load();
                    Ext.Msg.alert('提示', '修改成功!')
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    /**
     * 编辑正则约束值得键值对
     * @param {String} editOrNew 该条键值对是新建或编辑状态
     * @param {Ext.data.Store} store RegexValues的数据
     * @param {Ext.data.Model} record 该条regexValue的数据
     * @param {Number} configurableId 可配置产品Id
     */
    editRegexValue: function (editOrNew, store, record, configurableId) {
        Ext.create('CGP.product.view.managerskuattribute.view.edit.EditRegexValue', {
            editOrNew: editOrNew,
            store: store,
            configurableId: configurableId,
            record: record
        }).show();
    },

    /**
     * 添加新的Sku属性
     * @param skuAttributeGrid 展示Sku属性的grid
     */
    addProductAttribute: function (skuAttributeGrid, isSku = true) {
        var me = this;
        var productId = me.id;
        var profileStore = Ext.create('CGP.product.view.productattributeprofile.store.ProfileStore', {
            params: {
                filter: Ext.JSON.encode([{
                    name: 'productId',
                    type: 'number',
                    value: productId
                }])
            }
        });

        var win = new Ext.window.Window({
            title: i18n.getKey('addAttribute'),
            modal: true,
            width: 950,
            height: 600,
            layout: 'fit',
            items: [{
                xtype: 'selectnoattributegrid',
                productId: productId,
                isSku: false,
                skuAttributeGrid: skuAttributeGrid
            }],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    xtype: 'button',
                    text: i18n.getKey('nextStep'),
                    iconCls: 'icon_next_step',
                    handler: function (btn) {
                        var lastWin = btn.ownerCt.ownerCt;
                        var generalAttributeGrid = lastWin.items.items[0];
                        var selection = generalAttributeGrid.grid.getSelectionModel().getSelection();
                        var data = selection.map(function (item) {
                            return item.getData();
                        });

                        var nextStep = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            layout: 'fit',
                            width: 1000,
                            height: 600,
                            lastWin: lastWin,
                            title: '编辑可配置属性默认值|设置Profile',
                            items: [
                                {
                                    xtype: 'attribute_gridField',
                                    name: 'skuAttribute',
                                    itemId: 'skuAttribute',
                                    width: '100%',
                                    isSku: isSku,
                                    profileStore: profileStore,
                                    mainCategoryAttributeData: data,
                                    allowBlank: true,
                                    isValid: function () {
                                        var grid = this;
                                        var fields = grid.query('[itemId*=group_]');
                                        var isValid = true;
                                        var field2s = grid.query('[vtype*=code]');
                                        fields.map(function (item) {
                                            item.isValid() == false ? isValid = false : null;
                                        });
                                        field2s.map(function (item) {
                                            item.isValid() == false ? isValid = false : null;
                                        });
                                        return isValid;
                                    }
                                }
                            ],
                            bbar: {
                                xtype: 'bottomtoolbar',
                                lastStepBtnCfg: {
                                    hidden: false,
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt;
                                        win.lastWin.show();
                                        win.close();
                                    }
                                },
                                saveBtnCfg: {
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt;
                                        var controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller');
                                        var skuAttribute = win.items.items[0];
                                        if (skuAttribute.isValid()) {
                                            controller.submitAdd(skuAttribute, skuAttributeGrid, productId, true);
                                        } else {
                                            Ext.Msg.alert('提示', '当前属性的配置数据不符合要求');
                                        }
                                    }
                                }
                            },
                            listeners: {
                                afterrender: function () {
                                    var win = this;
                                    var skuAttribute = win.getComponent('skuAttribute');
                                    var toolBar = skuAttribute.getDockedItems('toolbar[dock="top"]')[0];
                                    toolBar.hide();
                                }
                            }
                        });
                        nextStep.show();
                        lastWin.hide();

                    }
                }
            }
        });
        win.show();
    },
    /**
     * 添加属性
     * @param generalAttributeGrid 选择属性grid
     * @param skuAttributeGrid Sku属性展示grid
     * @param productId Sku属性所属的产品id
     * @param isSku 是否Sku属性
     */
    submitAdd: function (generalAttributeGrid, skuAttributeGrid, productId) {
        var controller = this;
        var grid = generalAttributeGrid;
        var attributes = grid.store.proxy.data;

        //统计当前产品的Sku属性Id
        var lastSkuIdArr = [];
        skuAttributeGrid.store.data.each(function (item) {
            lastSkuIdArr.push(item.get('id'));
        });
        //遍历属性，把属性添加的对应的profile里面
        if (attributes.length == 0) {
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('pleaseSelectAttribute'));
            return;
        }
        //如果是非属性版本，新建的时候不需要attributeOptions字段
        if (Ext.isEmpty(JSGetQueryString('attributeVersionId'))) {
            attributes.map(function (item) {
                delete item.attributeOptions;
            });
        }
        JSSetLoading(true);
        setTimeout(function () {
            var url = adminPath + 'api/products/configurable/' + productId + '/skuAttributes';
            JSAjaxRequestForAttributeVersion(url, 'POST', true, {
                    attributeDefaultValues: attributes
                }, i18n.getKey('添加成功!') + '!',
                function (require, success, response) {
                    if (success) {
                        var responseText = Ext.JSON.decode(response.responseText);
                        if (responseText.success) {
                            var store = skuAttributeGrid.getStore();
                            store.load({
                                callback: function (records, store) {
                                    if (!Ext.Object.isEmpty(generalAttributeGrid.profileAttributeData)) {
                                        //统计添加前的skuId和添加后的skuId，筛选出新添加的sku
                                        var newSkuArr = [];
                                        records.map(function (item) {
                                            if (Ext.Array.contains(lastSkuIdArr, item.get('id'))) {

                                            } else {
                                                newSkuArr.push(item.raw);
                                            }
                                        });

                                        controller.addAttributeToProfile(generalAttributeGrid, newSkuArr);
                                    }
                                }
                            });

                        }
                    }
                    JSSetLoading(false);
                    generalAttributeGrid.ownerCt.lastWin.close();
                    generalAttributeGrid.ownerCt.close();
                });
        }, 100);

    },
    /**
     * 把添加的属性也添加到指定的profiel分组中
     * @param data
     */
    addAttributeToProfile: function (generalAttributeGrid, skuAttributeArr) {
        var profileAttributeData = generalAttributeGrid.profileAttributeData;
        var result = {};
        for (var i = 0; i < skuAttributeArr.length; i++) {
            var skuAttribute = skuAttributeArr[i];
            var attributeId = skuAttributeArr[i].attributeId;
            if (profileAttributeData[attributeId]) {//该属性配置了指定profile，和group
                console.log(attributeId)
                var profileId = profileAttributeData[attributeId].profileId;
                var groupId = profileAttributeData[attributeId].groupId;
                if (result[profileId]) {
                    //构建过了就不重复构建
                } else {
                    result[profileId] = result[profileId] || generalAttributeGrid.profileStore.getById(profileId).getData();
                    //为使用到的profile里面的group构建skuAttributes
                    result[profileId].groups.map(function (group) {
                        group.skuAttributes = group.skuAttributes || [];
                        group.attributes.map(function (skuAttribute) {
                            if (group.skuAttributes.indexOf(skuAttribute.id) == -1) {
                                group.skuAttributes.push(skuAttribute.id);
                            }
                        });
                        delete group.attributes;
                    });
                }

                //把属性添加到构建好的group里面
                for (var j = 0; j < result[profileId].groups.length; j++) {
                    if (groupId == result[profileId].groups[j]._id) {
                        result[profileId].groups[j].skuAttributes.push(skuAttribute.id);
                    }
                }
            }
        }
        console.log(result);

        var saveAttributeProfile = function (data) {
            var url;
            var jsonData = data;
            url = adminPath + 'api/attributeProfile/' + data._id;
            JSAjaxRequestForAttributeVersion(url, 'PUT', true, jsonData, '添加属性成功\n添加到指定profile成功', function (require, success, response) {
            }, false);
        }
        for (var i in result) {
            console.log(result[i]);
            //服了，这数据的传输格式
            saveAttributeProfile(result[i]);
        }
        generalAttributeGrid.profileAttributeData = {};
        generalAttributeGrid.profileStore.load();
    },
    /**
     * 检查该产品下的SkuProduct有该属性的Sku多少种
     * @param attributeId
     * @param productId
     * @param inputType
     * @param skuAttributeId
     *  @param skuAttributeGrid
     *  @param record
     */
    removeSkuAttribute: function (attributeId, productId, inputType, skuAttributeId, skuAttributeGrid) {
        //获得目前拥有的已经使用的options
        skuAttributeGrid.el.mask('处理中...');
        skuAttributeGrid.updateLayout();
        var request = {
            method: 'GET',
            url: adminPath + 'api/products/configurable/' + productId + '/' + attributeId + '/options' +
                '?access_token=' + Ext.util.Cookies.get('token'),
            success: function (response) {
                skuAttributeGrid.el.unmask();
                var resp = Ext.JSON.decode(response.responseText);
                var options = resp.data;
                var optionValue;
                if (options.length <= 1) {
                    if (options.length == 1) {
                        optionValue = options[0].optionIds;
                    } else {
                        optionValue = "";
                    }

                    Ext.Ajax.request({
                        method: 'PUT',
                        url: adminPath + 'api/products/configurable/' + productId + '/' + attributeId + '/options?access_token=' + Ext.util.Cookies.get('token') + '&option=' + optionValue,
                        success: function (response, options) {
                            var resp = Ext.JSON.decode(response.responseText);
                            if (resp.success) {
                                var store = skuAttributeGrid.getStore();
                                store.remove(store.getById(skuAttributeId));
                                skuProductGrid.getStore().load();

                            } else {
                                Ext.Msg.alert(i18n.getKey('requestFailed'), resp.data.message);
                            }
                        },
                        failure: function (resp, options) {
                            var response = Ext.JSON.decode(resp.responseText);
                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                        }
                    });

                    return;

                }

                //生成raidos
                var items = [];
                Ext.Array.each(options, function (option) {
                    var item = {
                        boxLabel: option.value,
                        name: 'option',
                        inputValue: option.optionIds
                    };
                    items.push(item);
                })
                var optionForm = new Ext.form.Panel({
                    region: 'center',
                    items: [
                        {
                            xtype: 'radiogroup',
                            fieldLabel: 'Options',
                            itemId: 'radiogroup',
                            defaults: {
                                flex: 1
                            },
                            layout: 'hbox',
                            items: items
                        }
                    ],
                    tbar: [
                        {
                            xtype: 'button',
                            text: 'save',
                            handler: saveSelectOption
                        }
                    ]
                });

                var window = new Ext.window.Window({
                    title: i18n.getKey('options'),
                    layout: 'border',
                    width: 600,
                    height: 400,
                    items: [optionForm]
                });

                window.show();

                //保留选中的option
                function saveSelectOption() {
                    var radiogroup = this.ownerCt.ownerCt.getComponent('radiogroup');
                    var option = radiogroup.getValue().option;

                    Ext.Ajax.request({
                        method: 'PUT',
                        url: adminPath + 'api/products/configurable/' + productId + '/' + attributeId + '/options?access_token=' + Ext.util.Cookies.get('token') + '&option=' + option,
                        success: function (response, options) {
                            var resp = Ext.JSON.decode(response.responseText);
                            if (resp.success) {
                                var store = skuAttributeGrid.getStore();
                                store.remove(store.getById(skuAttributeId));
                                Ext.getCmp('SkuProductGrid').getStore().load();
                                window.close();
                            } else {
                                Ext.Msg.alert(i18n.getKey('requestFailed'), resp.data.message);
                            }
                        },
                        failure: function (resp, options) {
                            var response = Ext.JSON.decode(resp.responseText);
                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                        }
                    });

                }
            },
            failure: function (resp, options) {
                skuAttributeGrid.el.unmask();
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        }
        if (Ext.Array.contains(['DropList', 'CheckBox', 'RadioButtons', 'Color'], inputType)) {
            Ext.Ajax.request(request);
        } else {
            var url = adminPath + 'api/products/configurable/' + productId + '/' + skuAttributeId + '/options' +
                '?access_token=' + Ext.util.Cookies.get('token') + '&option=null';

            JSAjaxRequestForAttributeVersion(url, 'PUT', true, null, null, function (require, success, response) {
                if (success) {
                    var resp = Ext.JSON.decode(response.responseText);
                    if (resp.success) {
                        var store = skuAttributeGrid.getStore();
                        store.remove(store.getById(skuAttributeId));
                        Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('removeskuattrsu') + '!');
                    }
                }
                skuAttributeGrid.el.unmask();

            });

        }

    },
    /**
     * confing配置对象，该对象中有
     * @param config 包含参数的配置对象
     * @AttributeGrid 属性页
     * @tab 外层的table.panel
     */
    addProductColumns: function (config) {
        var skuAttributeGrid = config.skuAttributeGrid;
        var skuAttributeStore = skuAttributeGrid.getStore();
        var productId = config.productId;
        var tab = config.tab;
        var activeTab = config.activeTab;
        var skuAttributeIds = [];
        skuAttributeStore.load({
            scope: this,
            async: false,
            callback: function (skuAttributes, operation, success) {
                var skuAttributeColumns = [];
                skuAttributeColumns.push({
                    autoSizeColumn: 'false',
                    width: 100,
                    dataIndex: 'id',
                    text: i18n.getKey('id')
                });
                skuAttributeColumns.push({
                    autoSizeColumn: false,
                    width: 150,
                    dataIndex: 'sku',
                    text: 'SKU'
                });
                Ext.Array.each(skuAttributes, function (skuAttribute) {
                    var skuAttributeColumn = {};
                    skuAttributeIds.push(skuAttribute.get('attribute').id);
                    skuAttributeColumn.text = skuAttribute.get('attribute').code;
                    skuAttributeColumn.renderer = function (value, metadata, record, rowIndex, colIndex, store, view) {
                        var value = [];
                        Ext.Array.each(record.data.attributeValues, function (attributeValue) {
                            if (Ext.Array.contains(skuAttributeIds, attributeValue['attributeId'])) {
                                var optionIds = attributeValue['optionIds'];
                                if (optionIds) {
                                    Ext.Array.each(optionIds.split(','), function (optionId) {
                                        Ext.Array.findBy(skuAttribute.get('attribute').options, function (option) {
                                            if (option['id'] == optionId) {
                                                value.push(option['name']);
                                            }
                                        })
                                    })
                                } else {
                                    if (attributeValue['attributeId'] == skuAttribute.get('attribute').id) {
                                        value.push(attributeValue['value']);
                                    }
                                }
                            }

                        });
                        return value.join(',');
                    };
                    skuAttributeColumns.push(skuAttributeColumn);

                });
                skuAttributeColumns.push({
                    dataIndex: 'salePrice',
                    width: 150,
                    text: i18n.getKey('salePrice')
                });

                skuAttributeColumns.push({
                    dataIndex: 'weight',
                    text: i18n.getKey('weight')
                });
                var SkuProductGrid = Ext.create('CGP.product.view.managerskuattribute.view.SkuProductGrid', {
                    gridId: 'SkuProductGrid',
                    skuAttributeGrid: skuAttributeGrid,
                    productId: productId,
                    tab: tab,
                    productColumns: skuAttributeColumns
                });
                tab.add(SkuProductGrid);
                if (activeTab) {
                    tab.setActiveTab(SkuProductGrid);
                }
            }
        });

    },
    /**
     *展现修改Sku属性window
     * @param value 记录的当前值
     * @param metaData
     * @param record 当前记录
     * @param rowIndex 记录的id
     * @param isSku 是否是Sku属性
     * @param id 记录的id
     * @param skuAttributeGrid skuAttributeGrid实例
     * @returns {Ext.button.Button}
     */
    modifySkuAttribute: function (value, metaData, record, rowIndex, isSku, id, skuAttributeGrid, isMemory) {
        var productId = skuAttributeGrid.productId,
            isLock = JSCheckProductIsLock(productId);

        Ext.create('CGP.product.view.managerskuattribute.view.modifySKuAttributeWindow', {
            id: id,
            isSku: isSku,
            record: record,
            isLock: isLock,
            isMemory: isMemory,
            skuAttributeGrid: skuAttributeGrid,
        }).show();
    },
    /**
     *提交修改Sku属性请求
     * @param id 产品id
     * @param data form的数据
     * @param record 记录的id
     * @param skuAttributeGrid skuAttributeGrid属性展示页面
     * @param win 当前的window
     */
    confirmModifySkuAttribute: function (id, data, record, skuAttributeGrid, win, isMemory) {
        //如果是非属性版本，新建的时候不需要attributeOptions字段
        if (Ext.isEmpty(JSGetQueryString('attributeVersionId'))) {
            delete data.attributeOptions;
        }
        var url = adminPath + 'api/products/configurable/' + id + '/skuAttributes/' + record.get('id');
        JSAjaxRequestForAttributeVersion(url, 'PUT', true, data, '修改成功!', function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    if (isMemory) {
                        // 本地store刷新方法
                        skuAttributeGrid.setStoreLoad();
                    } else {
                        skuAttributeGrid.store.load();
                    }
                    win.close();
                }
            }
        });
    },

    //修改
    editQuery: function (url, jsonData, isEdit, attributeVersionId) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true, attributeVersionId);
        return data
    },

    //查询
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

    //删除
    deleteQuery: function (url, callBack) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack()
                }
            }
        }, true)
    },

    //获取url
    getUrl: function (author, params) {
        const id = params?.id;
        var urlGather = {
            mainUrl: 'api/colors',
            addPart: 'addPart',
            deletePart: 'deletePart',
            selectPart: 'selectPart' + id,
            deletePartGrid: 'deletePartGrid' + id
        }
        return adminPath + urlGather[author];
    },

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, Msg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';


        JSAjaxRequest(url, method, true, jsonData, Msg || successMsg, callFn, true, attributeVersionId);
    },

    // 创建描述属性输入框
    createConditionComp: function (item, isDelete = true) {
        const {_id, value} = item,
            {id, clazz, code} = item['attribute'],
            controller = this;

        return {
            xtype: 'fieldcontainer',
            tagId: _id,
            name: code,
            itemId: code,
            getName: function () {
                return this.name;
            },
            diySetValue: function (data) {
                const me = this,
                    conditionComp = me.getComponent(code);
                conditionComp.diySetSelectValue(data);
            },
            diyGetValue: function () {
                const me = this,
                    conditionComp = me.getComponent(code),
                    selectValue = conditionComp.diyGetSelectValue(),
                    result = {
                        _id: _id,
                        clazz: 'com.qpp.cgp.domain.product.ProductDescriptionAttribute',
                        attribute: {
                            id: id,
                            clazz: clazz
                        },
                        code: code,
                        value: conditionComp.diyGetSelectValue(),
                    }

                if (selectValue !== 0 && selectValue !== 'false' && !selectValue) {
                    delete result.value
                }
                return result;
            },
            layout: 'hbox',
            items: [
                {
                    xtype: 'conditionComp',
                    name: code,
                    itemId: code,
                    data: item,
                    width: 520,
                    allowBlank: true,
                    isEnableCondition: false,
                },
                {
                    xtype: 'button',
                    iconCls: 'icon_error',
                    componentCls: "btnOnlyIcon",
                    itemId: 'switch',
                    name: 'switch',
                    height: '100%',
                    margin: '10 0 0 0',
                    isFilter: false,
                    recordClick: false, //记录点击
                    tooltip: '删除',
                    hidden: !isDelete,
                    handler: function (btn) {
                        const contaniner = btn.ownerCt.ownerCt,
                            conditionComp = btn.ownerCt,
                            url = adminPath + `api/productDescriptionAttributes/${_id}`


                        // 删除属性请求 attributeId
                        Ext.Msg.confirm('提示', '是否删除？', function (selector) {
                            if (selector === 'yes') {
                                controller.deleteQuery(url);
                                contaniner.remove(conditionComp);
                            }
                        })
                    }
                }
            ],
            listeners: {
                afterrender: function (comp) {
                    value && comp.diySetValue(value);
                }
            }
        }
    },

    // 创建选择描述属性弹窗
    createSelectDescription: function (form, params) {
        const controller = this,
            {versionedAttributeId, data} = params;
        return Ext.create('Ext.window.Window', {
            height: 700,
            width: 1000,
            layout: 'fit',
            modal: true,
            title: i18n.getKey('添加') + '_' + i18n.getKey('描述属性'),
            items: [
                // 创建查询描述属性
                Ext.create('CGP.product.view.managerskuattribute.view.SelectDescription', {
                    itemId: 'gridWindow',
                    idFilter: data,
                    versionedAttributeId: versionedAttributeId,
                })
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        const win = btn.ownerCt.ownerCt,
                            url = adminPath + `api/productDescriptionAttributes/versionedProductAttributes/${versionedAttributeId}/addition`,
                            gridWindow = win.getComponent('gridWindow'),
                            idGather = [],
                            attributeData = [],
                            selectionData = gridWindow.grid.getSelectionModel().getSelection();

                        selectionData.forEach(item => {
                            const {data} = item,
                                {id, clazz, code} = data;

                            idGather.push(
                                {
                                    clazz: 'com.qpp.cgp.domain.product.ProductDescriptionAttribute',
                                    attribute: {
                                        id: id,
                                        clazz: clazz,
                                    },
                                    code: code,
                                    value: null
                                }
                            );
                            attributeData.push(
                                {
                                    code: code,
                                    value: null,
                                    attribute: data
                                }
                            )
                        });

                        if (idGather.length) {
                            controller.asyncEditQuery(url, idGather, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        const data = responseText.data;
                                        // 添加属性请求
                                        form.ownerCt.renderData(data);
                                    }
                                }
                            })
                            win.close();
                        } else {
                            Ext.Msg.alert('提示', '请选择一条描述属性!');
                        }
                    }
                }
            }
        }).show()
    },

    //转换属性数据结构
    convertAttributeData: function (attributes, profileId) {
        var result = [];

        attributes.forEach(item => {
            const {
                    id,
                    sku,
                    code,
                    isSku,
                    enable,
                    hidden,
                    readOnly,
                    productId,
                    attribute,
                    displayName,
                    attributeId,
                    defaultValue,
                    sourceSkuAttributeId
                } = item,

                itemResult = {
                    id,
                    sku,
                    code,
                    isSku,
                    enable,
                    hidden,
                    readOnly,
                    productId,
                    attribute,
                    displayName,
                    attributeId,
                    defaultValue,
                    sourceSkuAttributeId,
                    _id: id,
                    name: code,
                    leaf: true,
                    expanded: false,
                }

            result.push(itemResult);
        })

        return result;
    },

    //转换组数据结构
    convertGroupsData: function (groups, profileId) {
        var result = [],
            controller = this;

        groups.forEach(item => {
            const {displayName, attributes, code, sort, name, _id} = item,
                itemResult = {
                    _id: _id,
                    profileId: profileId,
                    name: name,
                    code: code,
                    sort: sort,
                    attributes: attributes,
                    displayName: displayName,
                    leaf: true,
                    expanded: false,
                    children: controller.convertAttributeData(attributes, profileId),
                    /*leaf: !attributes.length,
                    expanded: !!attributes.length,
                    children: controller.convertAttributeData(attributes)*/
                }

            result.push(itemResult);
        })

        return result;
    },

    //转换treeStore所需的数据结构
    convertTreeStoreData: function (data) {
        var result = [],
            controller = this;
        data.forEach(item => {
            const {groups, name, productId, _id} = item,
                itemResult = {
                    _id: _id,
                    name: name,
                    productId: productId,
                    leaf: !groups.length,
                    expanded: !!groups.length,
                    children: controller.convertGroupsData(groups, _id)
                }

            result.push(itemResult);
        })
        return result;
    },

    //获取属性配置
    getAttributeProfile: function (productId, versionedAttributeId) {
        var controller = this,
            filter = [{
                name: 'productId',
                type: 'number',
                value: productId
            }];

        if (versionedAttributeId !== 'null' && versionedAttributeId) {
            filter.push({
                name: 'versionedAttribute._id',
                type: 'number',
                value: versionedAttributeId
            })
        }

        var url = `${adminPath}api/attributeProfile?page=1&start=0&limit=25&filter=${Ext.JSON.encode(filter)}`,
            data = controller.getQuery(url);

        return data;
    },

    //过滤出存在改属性的profile
    getExistProfile: function (attributeProfile, filterParams) {
        var controller = this,
            filterProfile = [],
            selectAttributes = [];

        attributeProfile?.forEach(item => {
            var {_id, groups} = item,
                filterGroups = [];

            groups?.forEach(group => {
                var {attributes} = group,
                    filterAttributes = JSGetFilteredValues(filterParams, attributes);

                if (filterAttributes?.length) {
                    filterGroups.push(group);
                    selectAttributes = Ext.Array.merge(selectAttributes, filterAttributes);
                }
            })

            item['groups'] = filterGroups;

            if (filterGroups.length) {
                filterProfile.push(item);
            }
        })

        return {
            filterProfile,
            selectAttributes
        };
    },

    getFilterStoreData: function (productId, versionedAttributeId, filterIds) {
        var controller = this,
            data = JSGetProductConfigAttribute(productId, versionedAttributeId),
            result = []

        data.forEach(item => {
            if (!filterIds.includes(item.id)) {
                result.push(item)
            }
        })

        return result;
    },

    /**
     * 添加新的profile属性
     * @param skuAttributeGrid 展示Sku属性的grid
     */
    addProfileProductAttribute: function (skuAttributeGrid, versionedAttributeId, filterIds, isSku) {
        var me = this,
            productId = skuAttributeGrid.productId,
            data = me.getFilterStoreData(productId, versionedAttributeId, filterIds),
            store = Ext.create('Ext.data.Store', {
                model: 'CGP.product.view.managerskuattribute.model.SkuAttribute',
                proxy: {
                    type: 'pagingmemory'
                },
                data: data
            })

        Ext.create('Ext.window.Window', {
            title: i18n.getKey('addAttribute'),
            modal: true,
            constrain: true,
            width: 1200,
            height: 600,
            layout: 'fit',
            items: [
                {
                    xtype: 'searchcontainer',
                    itemId: 'grid',
                    filterCfg: {
                        minHeight: 60,
                        header: false,
                        layout: {
                            type: 'table',
                            columns: 3
                        },
                        searchActionHandler: function (btn) { //重写本地查询
                            var me = this,
                                form = me.ownerCt.ownerCt,
                                searchcontainer = form.ownerCt,
                                store = searchcontainer.grid.store,
                                filterData = form.getQuery()

                            if (filterData.length) {
                                store.proxy.data = JSGetFilteredValues(filterData, data);
                            } else {
                                store.proxy.data = data;
                            }
                            store.load();
                        },
                        defaults: {
                            isLike: false,
                            labelWidth: 90,
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                name: 'id',
                                itemId: 'id',
                                fieldLabel: i18n.getKey('id'),
                            },
                            {
                                xtype: 'textfield',
                                name: 'code',
                                itemId: 'code',
                                fieldLabel: i18n.getKey('sku代码'),
                            },
                            {
                                xtype: 'textfield',
                                name: 'displayName',
                                fieldLabel: i18n.getKey('displayName'),
                                itemId: 'displayName'
                            },
                        ]
                    },
                    gridCfg: {
                        store: store,
                        editAction: false,
                        deleteAction: false,
                        selModel: new Ext.selection.CheckboxModel({
                            mode: 'SIMPLE'
                        }),
                        columnDefaults: {
                            tdCls: 'vertical-middle',
                            align: 'center',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip ="' + value + '"';
                                return value
                            }
                        },
                        editActionHandler: function (grid, rowIndex, colIndex) {

                        },
                        deleteActionHandler: function (view, colInde, rowInde, el, event, record, dom) {

                        },
                        tbar: {
                            hidden: true,
                            items: [
                                {
                                    text: i18n.getKey('add'),
                                    iconCls: 'icon_add',
                                    handler: function (btn) {

                                    }
                                },
                                {
                                    text: i18n.getKey('delete'),
                                    iconCls: 'icon_delete',
                                    handler: function (btn) {

                                    }
                                }
                            ]
                        },
                        columns: [
                            {
                                xtype: 'rownumberer',
                                tdCls: 'vertical-middle',
                                width: 45
                            },
                            {
                                dataIndex: 'id',
                                tdCls: 'vertical-middle',
                                width: 120,
                                text: i18n.getKey('id')
                            },
                            {
                                dataIndex: 'attribute',
                                width: 120,
                                tdCls: 'vertical-middle',
                                xtype: "componentcolumn",
                                text: i18n.getKey('attributeId'),
                                renderer: function (value, metadata, record) {
                                    metadata.tdAttr = 'data-qtip="' + i18n.getKey('check') + i18n.getKey('attribute') + '"';
                                    if (value) {
                                        return {
                                            xtype: 'displayfield',
                                            value: '<a href="#")>' + value.id + '</a>',
                                            listeners: {
                                                render: function (display) {
                                                    display.getEl().on("click", function () {
                                                        JSOpen({
                                                            id: 'attributepage',
                                                            url: path + 'partials/attribute/attribute.html?attributeId=' + value.id,
                                                            title: i18n.getKey('attribute'),
                                                            refresh: true
                                                        });
                                                    });
                                                }
                                            }
                                        };
                                    } else {
                                        return {
                                            xtype: 'displayfield',
                                            value: '<a href="#")>' + '' + '</a>'
                                        };
                                    }
                                }
                            },
                            {
                                dataIndex: 'code',
                                width: 200,
                                text: i18n.getKey('sku代码')
                            },
                            {
                                text: i18n.getKey('displayName'),
                                dataIndex: 'displayName',
                                itemId: 'displayName',
                                tdCls: 'vertical-middle',
                                width: 160,
                                renderer: function (value, metadata) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return value;
                                }
                            },
                            {
                                text: i18n.getKey('required'),
                                dataIndex: 'required',
                                renderer: function (value, metaData, record) {
                                    metaData.tdAttr = 'data-qtip="跳转至_属性映射"';
                                    metaData.style = `color:${value ? 'green' : 'red'};`;
                                    return value;
                                }

                            },
                            {
                                dataIndex: 'valueType',
                                text: i18n.getKey('attribute') + i18n.getKey('valueType'),
                                renderer: function (value, metadata, record) {
                                    if (isSku) {
                                        return record.get('attribute').valueType;
                                    } else {
                                        return value;
                                    }
                                }
                            },
                            {
                                dataIndex: 'selectType',
                                tdCls: 'vertical-middle',
                                text: i18n.getKey('selectType'),
                                flex: 1,
                                renderer: function (value, metadata, record) {
                                    if (isSku) {
                                        var selectType = record.get('attribute').selectType;
                                        metadata.style = `color:${selectType === 'NON' ? 'green' : 'orange'};`;
                                        var str = '';
                                        if (selectType === 'NON') {
                                            str = '输入型';
                                        } else if (selectType === 'MULTI') {
                                            str = '多选型';
                                        } else {
                                            str = '单选型';
                                        }
                                        return str;
                                    } else {
                                        return value;
                                    }
                                }
                            },
                        ],
                    }
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    xtype: 'button',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_save',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            searchcontainer = win.getComponent('grid'),
                            grid = searchcontainer.getComponent('grid'),
                            selection = grid.getSelectionModel().getSelection(),
                            data = selection.map(function (item) {
                                return item.getData();
                            });

                        skuAttributeGrid.addQueryData(data, []);
                        win.hide();
                    }
                }
            }
        }).show();
    },

    //storeTree过滤
    getFilterAttributeProfileTree: function (attributeProfile, filterParams, treePanel, me) {
        var controller = this,
            treeStore = treePanel.store,
            panel = treePanel.ownerCt,
            infoTab = panel.down('[itemId=infoTab]'),
            value = me.getValue(),
            key = me.name,
            attributeProfileTree = controller.convertTreeStoreData(attributeProfile),
            {filterProfile, selectAttributes} = controller.getExistProfile(attributeProfile, filterParams),
            filterAttributeProfileTree = controller.convertTreeStoreData(filterProfile);

        JSSetLoading(true);
        setTimeout(item => {
            treeStore.setRootNode({
                expanded: true,
                children: filterAttributeProfileTree.length ? filterAttributeProfileTree : attributeProfileTree
            });
            JSSetLoading(false);

            // 重新加载属性页
            infoTab.removeAll();
            infoTab.addItem();
            treePanel.getSelectionModel().select(1);

            var attributePanel = panel.down('[itemId=attributePanel]');

            // key ('configId','code')
            attributePanel.setTriggerFilter(key, value);
        }, 1000);
    }
});
