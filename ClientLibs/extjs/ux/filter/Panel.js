/**
 *  该组件的过滤项必须有itemId字段，不然会有问题，待修复
 */
Ext.define('Ext.ux.filter.Panel', {
    extend: 'Ext.form.Panel',
    alias: 'widget.uxfilter',
    alternateClassName: ['Ext.FilterPanel', 'Ext.filter.FilterPanel'],
    mixins: {
        configurable: 'Ext.ux.util.Configurable'
    },
    cfgModel: 'Ext.ux.configuation.ViewConfigModel',
    filterText: {
        reach: '至',
        read: '查询',
        clear: '清空',
        query: '查询'
    }
    /**
     * @cfg {Number} columnCount
     */,
    config: {
        columnCount: 3,
        bodyStyle: 'padding:10px 5px 5px',
        searchAction: true,
        clearAction: true,
        searchActionHandler: Ext.emptyFn,
        autoScroll: true,
        fieldDefaults: {
            labelAlign: 'right',
            layout: 'anchor',
            width: 260,
            labelWidth: 80,
            style: 'margin-right:20px; margin-top : 5px;'
        },
        items: [],
        read: 'Search',
        clear: 'Clear',
        buttonAlign: 'left'
    }
    /* @override */,
    constructor: function (config) {
        var me = this;
        initResource(me.filterText);
        config = config || {};
        Ext.apply(me.fieldDefaults, config.defaults);
        config = Ext.merge({
            autoScroll: me.config.autoScroll,
            layout: {
                type: 'table',
                columns: me.config.columnCount
            },
            title: me.filterText.title,
            items: []
        }, config);
        me._items = config.items;


        config.items = []; //在loadConfigData中重新生成items
        //        config.title = me.filterText.query;
        me.header = {
            height: 40,
            title: me.filterText.query
        };
        me.callParent([config]);

        me.addButton();

        if (me.remoteCfg && (me.cfgStore || me.cfgProxy || me.cfgData)) {
            me.loadConfig();
        } else {
            var data = [];
            Ext.Array.forEach(me._items, function (c) {
                data.push({
                    data: {
                        visible: true,
                        configuration: c
                    }
                });
            });
            me.loadConfigData(data);
        }
    },

    onRender: function (parentNode, containerIdx) {
        var me = this;
        me.callParent(arguments);
        me.el.on("keydown", function (event, target) {
            if (event.button == 12) {
                var searchButton = me.getComponent("fieldContainer").getComponent("searchButton");
                searchButton.handler(searchButton);
            }
        });
    },


    addButton: function () {

        var me = this;

        //加入search按钮和clear按钮
        if (me.searchAction || me.clearAction) {

            var containerItems = [];

            if (me.config.searchAction) {
                containerItems.push({
                    xtype: 'button',
                    text: me.filterText.read,
                    handler: me.searchActionHandler,
                    itemId: 'searchButton',
                    iconCls: 'icon_query'
                })
            }

            if (me.config.clearAction) {
                containerItems.push({
                    xtype: 'button',
                    text: me.filterText.clear,
                    itemId: 'clearButton',
                    iconCls: 'icon_clear',
                    style: 'margin-left:15px',
                    handler: function (btn) {
                        var filterForm = btn.ownerCt.ownerCt;
                        filterForm.reset();
                    }
                })
            }

            me._items.push({
                xtype: 'fieldcontainer',
                width: 200,
                layout: 'hbox',
                itemId: 'fieldContainer',
                defaults: {
                    flex: 1
                },
                style: 'margin-left:60px',
                items: containerItems
            });

        }

    },

    loadConfigData: function (records) {
        var me = this;
        me.suspendLayouts();
        me.items.each(function (i) {
            me.remove(i);
        });
        Ext.each(records, function (item) {
            me.addColumn(item.data);
        }, this);
        me.resumeLayouts(true);
    },
    showConfigError: function (msg) {
        var item = Ext.ComponentManager.create({
            html: '<span>' + this.configErrorText + ':<br/>' + msg + '</span>',
            border: false
        }, 'container');
        this.add(item);
    }

    /* @protected */,
    addColumn: function (obj) {
        var me = this;
        var cfg;
        try {
            if (Ext.isObject(obj['configuration'])) {
                cfg = obj['configuration'];
                Ext.Object.each(me.filterParams, function (key, value) {
                    if (key == cfg.name) {
                        //cfg.value = value;
                    }
                })
            } else {
                if (!obj['visible']) return;
                eval('cfg = {' + obj['configuration'] + '}');
                cfg.fieldLabel = obj['headerText'];
                cfg.name = obj['dataField'];
                cfg.xtype = obj['xtype'];
                cfg.itemId = obj['itemId'];
                cfg.hidden = false;
            }
        } catch (e) {
            //<debug>
            Ext.Error.raise("Error in Ext.ux.filter.Panel's addColumn");
            //</debug>
        }
        var cmp = cfg || {};
        Ext.applyIf(cmp, this.fieldDefaults);

        Ext.Array.forEach(this._items, function (i) {
            if (i.itemId == cmp.itemId) {
                cmp = Ext.merge(i, cmp);
            }
        });

        var colspan = cmp.colspan || 1;
        cmp.width = cmp.width * colspan;
        if (cmp.scope === true) {
            var item = Ext.create('Ext.ux.form.field.DateRange', {
                name: cmp.name,
                itemId: cmp.itemId,
                fieldLabel: cmp.fieldLabel,
                width: 360,
                format: cmp.format,
                valueType: cmp.valueType
            })
            Ext.Object.each(me.filterParams, function (key, value) {
                if (item.items.items[0].name == key) {
                    var time = Ext.Date.format(new Date(Number(value)), 'Y-m-d')
                    item.items.items[0].setValue(time);
                } else if (item.items.items[1].name == key) {
                    var time = Ext.Date.format(new Date(Number(value)), 'Y-m-d')
                    item.items.items[1].setValue(time);
                }
            })
            this.add(item);
        } else {
            var item = Ext.ComponentManager.create(cmp);
            Ext.Object.each(me.filterParams, function (key, value) {
                if (key == item.name) {
                    if (item.xtype == 'combo' || item.xtype == 'combobox') {
                        if (Ext.isEmpty(item.isHash) || item.isHash === true) {
                            var valueFieldName = item.valueField;
                            var modelName = item.store.model.modelName;
                            var valueType;
                            var fields = Ext.ModelManager.getModel(modelName).getFields();
                            Ext.Array.each(fields, function (a) {
                                if (a.name == valueFieldName) {
                                    valueType = a.type.type;
                                }
                            })
                            if (valueType == 'int') {
                                item.setValue(parseInt(value));
                            } else if (valueType == 'auto') {
                                var data = item.store.data.items;
                                Ext.Array.each(data, function (d) {
                                    if (d.data[valueFieldName]) {
                                        var type = typeof (d.data[valueFieldName]);
                                        if (type == 'string') {
                                            item.setValue(value);
                                        } else {
                                            item.setValue(parseInt(value));
                                        }
                                    }
                                })
                            } else if (valueType == 'bool') {
                                item.setValue(Boolean(value));
                            } else {
                                item.setValue(value);
                            }
                        }
                    } else if (item.xtype == 'numberfield') {
                        item.setValue(parseInt(value));
                    } else {
                        item.setValue(value);
                    }
                }
            })
            this.add(item);


        }
    }
    /* get query string */,
    getQuery: function () {
        var querys = [],
            f = 0,
            fields,
            field, val, name, sp, type;

        fields = this.form.getFields().items;

        for (; f < fields.length; f++) {

            field = fields[f];
            name = field.name;

            //加组件过滤
            if (!field.isFilterComp) {

                val = field.diyGetValue ? field.diyGetValue() : field.getValue();


                if (field.xtype === 'gridcombo' || field.xtype === 'singlegridcombo') {
                    val = field.getSubmitValue()[0];
                }

                if (field.xtype === 'productcategorycombo') {
                    val = field.value ? field.value.toString() : null;
                }

                if (!Ext.isEmpty(val)) {
                    var query = {};
                    query.name = name;

                    if (Ext.isDate(val)) {
                        if (!Ext.isEmpty(field.change)) {
                            var time = val.getTime();
                            var resultTime;
                            resultTime = time + (24 * 60 * 60 * 1000 * field.change);
                            val = new Date(resultTime);
                        }
                        var values = Ext.Date.format(val, 'Y-m-d H:i:s');
                        query.value = values;
                        query.type = 'date';
                    } else if (Ext.isString(val)) {
                        var values;
                        if (!Ext.isEmpty(field.isExtraParam) && field.isExtraParam == true) {
                            var extraParamData = {};
                            if (field.itemId == 'extraParamValue' && !Ext.isEmpty(field.getValue())) {
                                Ext.each(fields, function (item) {
                                    if (item.itemId == 'extraParamName') {
                                        extraParamData[item.getValue()] = field.getValue();
                                    }
                                });
                                query.value = extraParamData;
                                query.type = 'string';
                            }

                        } else {
                            if (!Ext.isEmpty(field.isBoolean) && field.isBoolean == true) {
                                query.value = val;
                                query.type = 'boolean';
                            } else if (!Ext.isEmpty(field.isNumber) && field.isNumber == true) {
                                //处理[{"name":"includeIds","value":"[111,1212]","type":"number"}]这种情况
                                query.value = val;
                                query.type = 'number';
                            } else {
                                //includeIds 和excludeIds 不需要对特殊字符进行处理
                                if (query.name == 'includeIds' || query.name == 'excludeIds' || query.name == 'clazz') {
                                    query.value = val;
                                    query.type = 'string';
                                } else {
                                    //正则表达式特殊字符转译
                                    values = val.replace(new RegExp('(?=[\\/+*?\\[\\].\(\)|$^])', 'g'), '\\');

                                    if (Ext.isEmpty(field.isLike) || field.isLike == true) {
                                        if (field.isArray) {
                                            values = values.split(',');
                                        }
                                        values = "%" + values.replace("'", "''") + "%";

                                    } else if (!Ext.isEmpty(field.isLike) && field.isLike === false) {
                                        if (field.isArray) {
                                            values = values.split(',');
                                        }
                                        query.operator = 'exactMatch';
                                    }
                                    query.value = values;
                                    query.type = 'string';
                                }
                            }
                        }
                    } else if (Ext.isNumber(val)) {
                        query.value = val;
                        query.type = "number";
                    } else if (Ext.isBoolean(val)) {
                        query.value = val;
                        query.type = 'boolean';
                    } else if (Ext.isArray(val)) {
                        if (Ext.isEmpty(field.isArray) || field.isArray == false) {
                            Ext.Array.remove(val, null);
                            if (!val.length > 0) {
                                continue;
                            }
                            query.value = val.join(',');
                            query.type = 'string';
                        } else if (!Ext.isEmpty(field.isArray) && field.isArray === true) {
                            Ext.Array.remove(val, null);
                            if (!val.length > 0) {
                                continue;
                            }
                            query.value = val;
                            query.type = 'string';
                        }
                    }

                    // 加多选查询
                    if (field.isMultiSelect) {
                        var valueType = field.valueType || 'string',
                            valTypeIsString = typeof val === 'string';

                        query.value = valTypeIsString ? val : val.join(',');
                        query.type = `array,${valueType}`;
                    }

                    querys.push(query);
                }
            }
        }

        for (var i = 0; i < querys.length; i++) {
            if (Ext.isEmpty(querys[i].value)) {
                querys.remove(i);
            }
        }

        return querys;
    }
    /* clear all inputs */,
    reset: function () {
        //        this.form.reset();
        Ext.suspendLayouts();

        var me = this.form,
            fields = me.getFields().items,
            f,
            fLen = fields.length;
        //不清除已经隐藏的field的值  现阶段作为页面默认filter  不能被清除
        //添加allowReset字段，allowReset无值，和为false时不能重置值
        for (f = 0; f < fLen; f++) {
            if (!fields[f].isVisible() && !fields[f].allowReset) {
                continue;
            }
            fields[f].reset();
        }

        Ext.resumeLayouts(true);
    }
});
Array.prototype.remove = function (dx) {
    if (isNaN(dx) || dx > this.length) {
        return false;
    }
    for (var i = 0, n = 0; i < this.length; i++) {
        if (this[i] != this[dx]) {
            this[n++] = this[i];
        }
    }
    this.length -= 1;
};
