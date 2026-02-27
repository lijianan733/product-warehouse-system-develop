/**
 *  v1.2.4 2012-04-02
 *  author: Mac_J
 *  添加了filterCfg,自己根据内容进行布局，和调整大小
 *          filterCfg: {
            minHeight: 125,
            layout: {
            type: 'column',
            columns: 2
            },
            fieldDefaults: {
                labelAlign: 'right',
                layout: 'anchor',
                style: 'margin-right:20px; margin-top : 5px;',
                labelWidth: 50
            },
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'numberfield',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                }

            ]
        }

 */
Ext.define('Ext.form.field.GridComboBox', {
    extend: 'Ext.form.field.Picker',
    requires: ['Ext.util.DelayedTask', 'Ext.EventObject', 'Ext.view.BoundList',
        'Ext.view.BoundListKeyNav', 'Ext.data.StoreManager', 'Ext.grid.View'],
    alternateClassName: 'Ext.form.GridComboBox',
    alias: ['widget.gridcombobox', 'widget.gridcombo'],
    triggerCls: Ext.baseCSSPrefix + 'form-arrow-trigger',
    multiSelect: false,
    delimiter: ',',
    displayField: 'text',
    triggerAction: 'all',
    allQuery: '',
    queryParam: 'query',
    autoQuery: true,//是否开启输入自动查询功能
    queryMode: 'remote',
    queryCaching: true,
    pageSize: 0,
    autoSelect: true,
    typeAhead: false,
    typeAheadDelay: 250,
    selectOnTab: true,
    forceSelection: false,
    filter: null,//过滤的panel
    filterCfg: null,//配置过滤项
    defaultListConfig: null,//不能把对象作为初始值
    // private
    infoUrl: null,//一个获取到详细信息的接口，用于通过id设置初始值,格式如http:aip/product/{id}/info
    isHiddenCheckSelected: true,//是否隐藏查看已选记录的按钮
    ignoreSelection: 0,
    valueType: 'recordData',//recordData,idReference,id为可选的值类型
    bindFilterFun: function (store) {
        var me = this;
        var p = store.getProxy();
        p.filter = me.filter;
    },
    initComponent: function () {
        var me = this,
            isDefined = Ext.isDefined,
            store = me.store,
            transform = me.transform,
            transformSelect, isLocalMode;
        // <debug>
        me.defaultListConfig = Ext.Object.merge({
            emptyText: '',
            loadingText: 'Loading...',
            loadingHeight: 70,
            minWidth: 70,
            maxHeight: 450,
            shadow: 'sides'
        }, me.defaultListConfig);
        if (!store && !transform) {
            Ext.Error
                .raise('Either a valid store, or a HTML select to transform, must be configured on the combo.');
        }
        if (me.typeAhead && me.multiSelect) {
            Ext.Error
                .raise('typeAhead and multiSelect are mutually exclusive options -- please remove one of them.');
        }
        if (me.typeAhead && !me.editable) {
            Ext.Error
                .raise('If typeAhead is enabled the combo must be editable: true -- please change one of those settings.');
        }
        if (me.selectOnFocus && !me.editable) {
            Ext.Error
                .raise('If selectOnFocus is enabled the combo must be editable: true -- please change one of those settings.');
        }
        // </debug>
        this.addEvents('beforequery', 'select', 'setvalue');
        // Build store from 'transform' HTML select element's
        // options
        if (!store && transform) {
            transformSelect = Ext.getDom(transform);
            if (transformSelect) {
                store = Ext.Array.map(Ext.Array.from(transformSelect.options), function (option) {
                    return [option.value, option.text];
                });
                if (!me.name) {
                    me.name = transformSelect.name;
                }
                if (!('value' in me)) {
                    me.value = transformSelect.value;
                }
            }
        }
        me.bindStore(store, true);
        store = me.store;
        if (store.autoCreated) {
            me.queryMode = 'local';
            me.valueField = me.displayField = 'field1';
            if (!store.expanded) {
                me.displayField = 'field2';
            }
        }
        if (!isDefined(me.valueField)) {
            me.valueField = me.displayField;
        }
        isLocalMode = me.queryMode === 'local';
        if (!isDefined(me.queryDelay)) {
            me.queryDelay = isLocalMode ? 10 : 500;
        }
        if (!isDefined(me.minChars)) {
            me.minChars = isLocalMode ? 0 : 4;
        }
        if (!me.displayTpl) {
            me.displayTpl = Ext.create('Ext.XTemplate', '<tpl for=".">' + '{[typeof values === "string" ? values : values.' + me.displayField + ']}' + '<tpl if="xindex < xcount">' + me.delimiter + '</tpl>' + '</tpl>');
        } else if (Ext.isString(me.displayTpl)) {
            me.displayTpl = Ext.create('Ext.XTemplate', me.displayTpl);
        }
        me.callParent();
        me.doQueryTask = Ext.create('Ext.util.DelayedTask', me.doRawQuery, me);
        // store has already been loaded, setValue
        if (me.store.getCount() > 0) {
            /* if (!Ext.Object.isEmpty(me.value)) {
                 me.setValue(me.value);
             }*/
        }
        // render in place of 'transform' select
        if (transformSelect) {
            me.render(transformSelect.parentNode, transformSelect);
            Ext.removeNode(transformSelect);
            delete me.renderTo;
        }
    },
    beforeBlur: function () {
        var me = this;
        me.doQueryTask.cancel();
        if (me.forceSelection) {
            me.assertValue();
        } else {
            me.collapse();
        }
    },
    /**
     *设置值，通过调用model中proxy来请求数据，再使用该数据实例来设置值
     * @param keys id列表
     */
    setInitialValue: function (keys) {
        var me = this;
        var model = me.store.model;
        var recordData = [];
        if (me.infoUrl) {
            //使id取回的数据按照原配置的顺序排序，但是无实际意义，因为取值的时候遍历对象是按照数值大小排序的
            for (var i = 0; i < keys.length; i++) {
                var url = me.infoUrl.replace(/[{][a-zA-z]+[}]/, keys[i]);
                (function (index) {
                    JSAjaxRequest(url, 'GET', true, null, null, function (require, success, response) {
                        var responseText = Ext.JSON.decode(response.responseText);
                        var newModel = new model(responseText.data.content[0]);
                        recordData[index] = (newModel.getData());
                        if (recordData.length == keys.length) {
                            me.setValue(recordData);
                        }
                    })
                })(i);
            }
        } else {
            //使id取回的数据按照原配置的顺序排序
            for (var i = 0; i < keys.length; i++) {
                (function (index) {
                    model.load(keys[i], {
                        scope: this,
                        failure: function (record, operation) {

                        },
                        success: function (record, operation) {
                            recordData.push(record.getData());
                            if (recordData.length == keys.length) {
                                me.setValue(recordData);
                            }
                        },
                        callback: function (record, operation) {
                        }
                    })
                })(i);
            }
        }
    },
    setInitialKeyValues: function (key, values) {
        var me = this,
            model = me.store.model,
            recordData = [];

        if (me.infoUrl) {
            for (var i = 0; i < values.length; i++) {
                var url = me.infoUrl.replace(/[{][a-zA-z]+[}]/, values[i]);
                (function (index) {
                    JSAjaxRequest(url, 'GET', true, null, null, function (require, success, response) {
                        var responseText = Ext.JSON.decode(response.responseText);
                        var newModel = new model(responseText.data.content[0]);
                        recordData[index] = newModel.getData();
                        if (recordData.length === values.length) {
                            me.setValue(recordData);
                        }
                    });
                })(i);
            }
        } else {
            var filters = values.map(item => ({
                name: key,
                value: item,
                type: typeof item,
                operator: "exactMatch"
            }));

            me.store.load({
                params: {
                    page: 1,
                    limit: 25,
                    filter: Ext.JSON.encode(filters)
                },
                callback: function (records, operation, success) {
                    if (success) {
                        var recordData = records.map(record => record.getData());
                        me.setValue(recordData);
                    } else {
                        // 处理加载失败的情况
                        Ext.Msg.alert('提示', '未查询到信息!');
                    }
                }
            });
        }
    },
    assertValue: function () {
        var me = this,
            value = me.getRawValue(),
            rec;
        rec = me.findRecordByDisplay(value);
        //only allow set single value for now.
        me.setValue(rec ? [rec.getData()] : []);//不再使用原始数据，而是使用经过model加载的数据，即以model中定义的字段为准
        me.collapse();
    },
    onTypeAhead: function () {
        var me = this,
            df = me.displayField;
        var st = me.store,
            rv = me.getRawValue();
        var r = me.store.findRecord(df, rv);
        if (r) {
            var nv = r.get(df),
                ln = nv.length,
                ss = rv.length;
            if (ss !== 0 && ss !== ln) {
                me.setRawValue(nv);
                me.selectText(ss, nv.length);
            }
        }
    },
    // invoked when a different store is bound to this combo
    // than the original
    resetToDefault: function () {
    },
    bindStore: function (store, initial) {
        var me = this,
            oldStore = me.store;
        // this code directly accesses this.picker, bc invoking
        // getPicker
        // would create it when we may be preping to destroy it
        if (oldStore && !initial) {
            if (oldStore !== store && oldStore.autoDestroy) {
                oldStore.destroy();
            } else {
                oldStore.un({
                    scope: me,
                    load: me.onLoad,
                    exception: me.collapse
                });
            }
            if (!store) {
                me.store = null;
                if (me.picker) {
                    me.picker.bindStore(null);
                }
            }
        }
        if (store) {
            if (!initial) {
                me.resetToDefault();
            }
            me.store = Ext.data.StoreManager.lookup(store);
            me.store.on({
                scope: me,
                load: me.onLoad,
                exception: me.collapse
            });
            if (me.picker) {
                me.picker.bindStore(store);
            }
        }
    },
    onLoad: function () {
        var me = this;
        //            value = me.value;使该组件不会渲染完就校验
        if (JSON.stringify(me.value) != "{}") {
            me.setValue(me.value);
            me.syncSelection();
        }
    },
    /**
     * @private Execute the query with the raw contents within
     *          the textfield.
     */
    doRawQuery: function () {
        this.doQuery(this.getRawValue());
    },
    doQuery: function (queryString, forceAll) {
        queryString = queryString || '';
        // store in object and pass by reference in
        // 'beforequery'
        // so that client code can modify values.
        var me = this,
            qe = {
                query: queryString,
                forceAll: forceAll,
                combo: me,
                cancel: false
            },
            store = me.store,
            isLocalMode = me.queryMode === 'local';

        if (me.fireEvent('beforequery', qe) === false || qe.cancel) {
            return false;
        }
        // get back out possibly modified values
        queryString = qe.query;
        forceAll = qe.forceAll;

        // query permitted to run
        if (forceAll || (queryString.length >= me.minChars)) {
            // expand before starting query so LoadMask can
            // position itself correctly
            me.expand();
            // make sure they aren't querying the same thing
            if (!me.queryCaching || me.lastQuery !== queryString) {
                me.lastQuery = queryString;
                store.clearFilter(!forceAll);
                if (isLocalMode) {
                    if (!forceAll) {
                        store.filter(me.displayField, queryString);
                    }
                } else {
                    store.load({
                        params: me.getParams(queryString)
                    });
                }
            }
            // Clear current selection if it does not match the
            // current value in the field
            if (me.getRawValue() !== me.getDisplayValue()) {
                me.ignoreSelection++;
                me.picker.getSelectionModel().deselectAll();
                me.ignoreSelection--;
            }

            if (me.typeAhead) {
                me.doTypeAhead();
            }
        }
        return true;
    },
    // private
    getParams: function (queryString) {
        var p = {},
            pageSize = this.pageSize;
        p[this.queryParam] = queryString;
        if (pageSize) {
            p.start = 0;
            p.limit = pageSize;
        }
        return p;
    },
    doTypeAhead: function () {
        if (!this.typeAheadTask) {
            this.typeAheadTask = Ext.create('Ext.util.DelayedTask', this.onTypeAhead, this);
        }
        if (this.lastKey != Ext.EventObject.BACKSPACE && this.lastKey != Ext.EventObject.DELETE) {
            this.typeAheadTask.delay(this.typeAheadDelay);
        }
    },
    onTriggerClick: function () {
        var me = this;
        if (!me.readOnly && !me.disabled) {
            if (me.isExpanded) {
                me.collapse();
            } else {
                me.onFocus({});
                if (me.triggerAction === 'all') {
                    me.doQuery(me.allQuery, true);
                } else {
                    me.doQuery(me.getRawValue());
                }
            }
            me.inputEl.focus();
        }
    },
    // store the last key and doQuery if relevant
    onKeyUp: function (e, t) {
        var me = this,
            key = e.getKey();
        if (me.autoQuery) {
            if (!me.readOnly && !me.disabled && me.editable) {
                me.lastKey = key;
                me.doQueryTask.cancel();

                // perform query w/ any normal key or backspace or
                // delete
                if (!e.isSpecialKey() || key == e.BACKSPACE || key == e.DELETE) {
                    if (me.getRawValue() == '') {
                        me.clearValue();
                        return;
                    }
                    me.doQueryTask.delay(me.queryDelay);
                } else if (key == e.ENTER) {
                    this.doQuery(this.getRawValue(), true);
                }
            }
        }
    },
    initEvents: function () {
        var me = this;
        me.callParent();
        // setup keyboard handling
        me.mon(me.inputEl, 'keyup', me.onKeyUp, me);
    },

    createPicker: function () {
        var me = this,
            menuCls = Ext.baseCSSPrefix + 'menu';
        var opts = Ext.apply({
            selModel: {
                mode: me.multiSelect ? 'SIMPLE' : 'SINGLE'
            },
            floating: true,
            hidden: true,
            ownerCt: me.ownerCt,
            cls: me.el.up('.' + menuCls) ? menuCls : '',
            store: me.store,
            displayField: me.displayField,
            focusOnToFront: false,
            pageSize: me.pageSize,
            gridCfg: me.gridCfg,
            owner: me
        }, me.listConfig, me.defaultListConfig);
        //对分页栏做处理，添加查看已选

        var pk = me.picker = new Ext.view.GridComboBoxList(opts);
        me.mon(pk, {
            itemclick: me.onItemClick,
            refresh: me.onListRefresh,
            scope: me
        });
        me.mon(pk.getSelectionModel(), {
            selectionChange: me.onListSelectionChange,
            scope: me
        });

        var grid = me.picker.grid;
        var bbar = Ext.Object.merge({
            xtype: 'uxfilter',
            header: false,
            border: false,
            dock: 'top',
            width: '100%',
            showSelectedRecord: me.showSelectedRecord.bind(me),
            isHiddenCheckSelected: me.isHiddenCheckSelected,
            cfgProxy: {
                url: path + me.cfgUrl + 'filter/' + me.block
            },
            itemId: 'filter',
            region: 'north',
            collapsible: true,
            createHandler: null,//跳转到创建改配置的页面的处理方法
            addButton: function () {
                var filter = this;
                //加入search按钮和clear按钮
                if (filter.searchAction || filter.clearAction || !filter.isHiddenCheckSelected) {
                    var containerItems = [];
                    if (filter.searchAction) {
                        containerItems.push({
                            xtype: 'button',
                            style: 'margin-left:60px',
                            text: filter.filterText.read,
                            handler: filter.searchActionHandler,
                            itemId: 'searchButton',
                            iconCls: 'icon_query'
                        })
                    }
                    if (filter.clearAction) {
                        containerItems.push({
                            xtype: 'button',
                            text: filter.filterText.clear,
                            itemId: 'clearButton',
                            iconCls: 'icon_clear',
                            style: 'margin-left:15px',
                            handler: function (btn) {
                                var filter = btn.ownerCt.ownerCt;
                                filter.reset();
                            }
                        })
                    }
                    if (filter.isHiddenCheckSelected == false) {
                        containerItems.push({
                            xtype: 'button',
                            text: '查看已选',
                            itemId: 'checkSelected',
                            iconCls: 'icon_check',
                            style: 'margin-left:15px',
                            handler: function (btn) {
                                var filter = btn.ownerCt.ownerCt;
                                filter.showSelectedRecord(btn);
                            }
                        })
                    }
                    if (filter.createHandler) {
                        containerItems.push({
                            xtype: 'button',
                            text: i18n.getKey('create'),
                            itemId: 'checkSelected',
                            iconCls: 'icon_create',
                            style: 'margin-left:15px',
                            handler: filter.createHandler
                        })
                    }
                    filter._items.push({
                        xtype: 'fieldcontainer',
                        width: 100 * containerItems.length + 60,
                        layout: 'hbox',
                        itemId: 'fieldContainer',
                        defaults: {
                            width: 90
                        },
                        items: containerItems
                    });

                }
            },
            searchActionHandler: function (btn) {
                var btn = this;
                var filterPanel = btn.ownerCt.ownerCt;
                var gridPanel = filterPanel.ownerCt;
                if (filterPanel.isValid()) {
                    gridPanel.getStore().loadPage(1);
                }
            },
            autoScroll: true,
            items: []
        }, me.filterCfg);
        if (me.filterCfg && me.filterCfg.items) {

        } else {
            bbar.searchAction = false;
            bbar.clearAction = false;
            if (me.isHiddenCheckSelected == true) {
                bbar.hidden = true;
            }
        }
        var filter = me.filter = grid.addDocked(bbar)[0];
        /*   var scope = {filter: filter}
           me.bindFilterFun.bind(scope);*/
        if (me.filterCfg && me.filterCfg.items) {
            /*  grid.getStore().un('beforeload', me.bindFilterFun, scope);
              grid.getStore().on('beforeload', me.bindFilterFun, scope);*/
            grid.getStore().on('beforeload', function (store) {

                var p = store.getProxy();
                p.filter = this.filter;
            }, {
                filter: me.filter
            })
        }
        return pk;
    },
    collapseIf: function (e) {//自定义点击那些位置不需要关闭
        var me = this;
        var selectedRecordWin = Ext.getCmp('showSelectedRecordWindow') || {el: {}};
        if (!me.isDestroyed && !e.within(me.bodyEl, false, true) && !e.within(me.picker.el, false, true) && !me.isEventWithinPickerLoadMask(e) && !e.within(selectedRecordWin.el, false, true)) {
            if (me.filter) {
                for (var i = 0; i < me.filter.items.items.length; i++) {
                    var item = me.filter.items.items[i];
                    if (item.getPicker && e.within(item.getPicker().el, false, true)) {
                        return true;
                    }
                }
            }
            me.collapse();
        }
    },
    mimicBlur: function (e) {
        var me = this,
            picker = me.picker;
        var selectedRecordWin = Ext.getCmp('showSelectedRecordWindow') || {el: {}};
        if (!picker || !e.within(picker.el, false, true) && !me.isEventWithinPickerLoadMask(e) && !e.within(selectedRecordWin.el, false, true)) {
            if (me.filter) {
                for (var i = 0; i < me.filter.items.items.length; i++) {
                    var item = me.filter.items.items[i];
                    if (item.getPicker && e.within(item.getPicker().el, false, true)) {
                        return true;
                    }
                }
            }
            me.callParent(arguments);
        }
    },
    showSelectedRecord: function (btn) {
        var grid = btn.ownerCt.ownerCt.ownerCt;
        var gridcombo = this;
        var win = Ext.create('Ext.window.Window', {
            title: '查看已选记录',
            id: 'showSelectedRecordWindow',
            layout: 'fit',
            height: 400,
            width: grid.width || gridcombo.width,
            modal: false,
            autoScroll: true,
            items: [
                {
                    xtype: 'grid',
                    itemId: 'grid',
                    viewConfig: {
                        enableTextSelection: true
                    },
                    columns: Ext.Array.merge([
                        {
                            xtype: 'actioncolumn',
                            width: 50,
                            tdCls: 'vertical-middle',
                            items: [
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    tooltip: 'Delete',
                                    handler: function (view, rowIndex, colIndex, a, b, record) {
                                        var store = view.getStore();
                                        Ext.Msg.confirm('提示', '确定删除？', callback);

                                        function callback(id) {
                                            if (id === 'yes') {
                                                if (gridcombo.multiSelect == true) {
                                                    store.proxy.data.splice(rowIndex, 1);
                                                    gridcombo.setValue(store.proxy.data);
                                                    store.load();
                                                } else {
                                                    store.proxy.data = null;
                                                    gridcombo.setSubmitValue();
                                                    store.load();
                                                }
                                            }
                                        }
                                    }
                                }
                            ]
                        }
                    ], Ext.clone(gridcombo.showSelectColumns) || Ext.clone(gridcombo.gridCfg.columns) || []),
                    store: Ext.create('Ext.data.Store', {
                        autoSync: true,
                        model: grid.getStore().model.$className,
                        proxy: {
                            type: 'memory'
                        },
                        data: Ext.clone(gridcombo.getArrayValue())
                    })
                }
            ],
        });
        win.show();
    },
    onListRefresh: function () {
        this.alignPicker();
        this.syncSelection();
    },
    onItemClick: function (picker, record) {
        /*
         * If we're doing single selection, the selection change
         * events won't fire when clicking on the selected
         * element. Detect it here.
         */
        var me = this,
            lastSelection = me.lastSelection,
            valueField = me.valueField,
            selected;

        if (!me.multiSelect && lastSelection) {
            selected = lastSelection[0];
            if (record.get(valueField) === selected.get(valueField)) {
                me.collapse();
            }
        }
    },
    onListSelectionChange: function (list, selectedRecords) {
        var me = this;
        // Only react to selection if it is not called from
        // setValue, and if our list is
        // expanded (ignores changes to the selection model
        // triggered elsewhere)
        if (!me.ignoreSelection && me.isExpanded) {
            if (!me.multiSelect) {
                Ext.defer(me.collapse, 1, me);
            }
            me.setValue(selectedRecords, false);
            if (selectedRecords.length > 0) {
                me.fireEvent('select', me, selectedRecords);
            }
            me.inputEl.focus();
        }
    },
    /**
     * @private Enables the key nav for the BoundList when it is
     *          expanded.
     */
    onExpand: function () {
        var me = this,
            keyNav = me.listKeyNav;
        var selectOnTab = me.selectOnTab,
            picker = me.getPicker();

        // redo layout to make size right after reload store
        picker.grid.doLayout();

        // Handle BoundList navigation from the input field.
        // Insert a tab listener specially to enable
        // selectOnTab.
        if (keyNav) {
            keyNav.enable();
        } else {
            keyNav = me.listKeyNav = Ext.create('Ext.view.BoundListKeyNav', this.inputEl, {
                boundList: picker,
                forceKeyDown: true,
                home: function (e) {
                    return true;
                },
                end: function (e) {
                    return true;
                },
                tab: function (e) {
                    if (selectOnTab) {
                        this.selectHighlighted(e);
                        me.triggerBlur();
                    }
                    // Tab key event is allowed to propagate to
                    // field
                    return true;
                }
            });
        }
        // While list is expanded, stop tab monitoring from
        // Ext.form.field.Trigger so it doesn't short-circuit
        // selectOnTab
        if (selectOnTab) {
            me.ignoreMonitorTab = true;
        }
        // Ext.defer(keyNav.enable, 1, keyNav); //wait a bit so
        // it doesn't react to the down arrow opening the picker
        me.inputEl.focus();
        me.syncSelection();
    },
    /**
     * @private Disables the key nav for the BoundList when it
     *          is collapsed.
     */
    onCollapse: function () {
        var me = this,
            keyNav = me.listKeyNav;
        if (keyNav) {
            keyNav.disable();
            me.ignoreMonitorTab = false;
        }
    },
    select: function (r) {
        this.setValue(r, true);
    },
    findRecord: function (field, value) {
        var ds = this.store,
            idx = ds.findExact(field, value);
        return idx !== -1 ? ds.getAt(idx) : false;
    },
    findRecordByValue: function (value) {
        return this.findRecord(this.valueField, value);
    },
    findRecordByDisplay: function (value) {
        return this.findRecord(this.displayField, value);
    },
    setValue: function (value, doSelect) {
        var me = this,
            txt = me.inputEl;
        var newValue = value;
        if (Ext.isArray(value)) {
            newValue = {};
            Ext.Array.each(value, function (data) {

                if (!Ext.isObject(data[me.valueField])) {
                    var newData = {};
                    newValue[data[me.valueField]] = data;
                }
            }, value)
        } else if (Ext.isObject(value) && value.hasOwnProperty(me.valueField)) {
            newValue = {};
            newValue[value[me.valueField]] = value;
        }

        me.value = newValue || {};
        if (Ext.isArray(value)) {
            me.fireEvent('setvalue', value, me);
        }
        if (me.store.loading)
            return me;
        me.setRawValue(me.getDisplayValue());
        if (txt && me.emptyText && !Ext.isEmpty(value))
            txt.removeCls(me.emptyCls);
        me.checkChange();
        if (doSelect)
            me.syncSelection(); //
        me.applyEmptyText();
        return me;
    },
    getDisplayValue: function () {
        var me = this,
            dv = [];
        Ext.Object.each(me.value, function (k, v) {
            var a = v[me.displayField];
            if (!Ext.isEmpty(a))
                dv.push(a);
        });
        return dv.join(',');
    },
    //return array value
    getValue: function () {
        /*if(this.multiSelect == true){
         var data = [];
         Ext.Object.each(this.value,function(key,value,item){
         data.push(item);
         }
         )
         return this.value = data;
         }*/

        return this.value || [];
    },
    getArrayValue: function () {
        var me = this;
        var value = this.value;
        var arr = [];
        Ext.Object.each(value, function (k, v) {
            if (this.hasOwnProperty(k)) {
                if (me.valueType == 'idReference') {
                    var obj = {};
                    obj[me.valueField] = v[me.valueField];
                    obj['clazz'] = v.clazz
                    arr.push(obj);
                } else if (me.valueType == 'recordData') {
                    arr.push(v);
                } else if (me.valueType == 'id') {
                    arr.push(v[me.valueField]);
                }
            }
        }, value);
        if (this.multiSelect) {
            return arr;
        } else {
            if (arr.length == 0)
                return null;
            return arr[0];
        }
    },
    //keys, spliter, doSelect
    setSubmitValue: function (keys, sp, ds) {
        var me = this,
            v = {},
            sp = sp || ',';
        if (keys) {
            Ext.Array.each(keys.split(sp), function (a) {
                var r = me.store.findRecord(me.valueField, a, 0, false, true, true);
                if (r)
                    v[a] = r.data;
            });
        }
        me.setValue(v, ds);
    },
    getSubmitValue: function () {
        var me = this,
            sv = [];
        Ext.Object.each(me.value, function (k, v) {
            sv.push(v[me.valueField]);
        });
        return sv;
    },
    /**
     * 修改对象比较逻辑，先取出id列表，比较id列表
     * @param v1
     * @param v2
     * @returns {boolean}
     */
    isEqual: function (v1, v2) {
        /* var fa = Ext.Array.from,
             i, len;
         v1 = fa(v1);
         v2 = fa(v2);
         len = v1.length;
         if (len !== v2.length) {
             return false;
         }
         for (i = 0; i < len; i++) {
             if (v2[i] !== v1[i]) {
                 return false;
             }
         }
         return true;*/
        var isValid = true;
        if (Ext.isObject(v1) && Ext.isObject(v2)) {
            var keys1 = Object.keys(v1);
            var keys2 = Object.keys(v2);
            if (keys1.length == keys2.length) {
                //比较两个数组里面的数据是否一致
                keys1.map(function (key) {
                    if (keys2.indexOf(key) == -1) {
                        isValid = false;
                    }
                });

            } else {
                isValid = false;
            }
        } else {
            isValid = JSObjectValueEqual(v1, v2);
        }
        return isValid;
    },
    clearValue: function () {
        this.setValue({});
    },
    syncSelection: function () {
        var me = this,
            pk = me.picker;
        if (pk && pk.grid) {
            var EA = Ext.Array,
                gd = pk.grid,
                st = gd.store;
            var cs = [];
            var sv = this.getSubmitValue();
            EA.each(st.data.items, function (r) {
                if (EA.contains(sv, r.data[me.valueField])) {
                    cs.push(r);
                }
            });
            gd.getSelectionModel().select(cs, false, true);
        }
    },
    checkChange: function () {
        if (!this.suspendCheckChange) {
            var me = this,
                newVal = me.getValue(),
                oldVal = me.lastValue;
            if (!me.isEqual(newVal, oldVal) && !me.isDestroyed) {
                me.lastValue = Ext.JSON.decode(Ext.JSON.encode(newVal));//处理gridCombo中change只会在第一次的时候触发
                if (newVal && oldVal && JSObjectValueEqual(newVal, oldVal)) {
                    return;
                }
                me.fireEvent('change', me, newVal, oldVal);
                me.onChange(newVal, oldVal);
            }
        }
    },
    isValid: function () {
        try {
            var me = this,
                disabled = me.disabled,
                validate = me.forceValidation || !disabled;


            return validate ? me.validateValue(me.processRawValue(me.getRawValue())) : disabled;
        } catch (e) {
            console.log(e)
        }

    },
});
